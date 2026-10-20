// A starting point: one question, the picker answers it, the host judges it.
//
// The module paints the stage only. Everything anybody touches — the answer field, the host's
// right/wrong — is the game's own: switched on with game.controls, heard with game.onControl.
// The host's copy is the brain: it alone has the content, keeps the state and decides.

const screen = document.getElementById('screen');

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

svoyak.ready().then((game) => {
  // Saved with every change, so a reloaded host picks up where it was.
  let state = game.saved ?? { done: false, right: null };

  const views = () => ({
    all: { question: game.content?.question, done: state.done, right: state.right },
  });

  const controls = () =>
    state.done
      ? {}
      : {
          answering: game.picker,
          hostAnswer: game.content?.answer ?? null,
          host: ['verdict'],
          seats: { [game.picker]: ['answer'] },
        };

  function commit() {
    const shown = views();
    game.save(state);
    game.show(shown);
    game.controls(controls());
    draw(shown.all);
  }

  function finish(right) {
    game.timer.stop('answer');
    state = { done: true, right };
    commit();
    game.finish({
      scores: right === null ? [] : [{ seat: game.picker, delta: right ? game.price : -game.price }],
      summary: right === null ? '—' : right ? '✓' : '✗',
    });
  }

  function draw(view) {
    if (!view) return;
    screen.replaceChildren(element('div', 'question', view.question ?? ''));
    if (view.done) screen.append(element('div', 'sv-card', view.right ? '✓' : '✗'));
  }

  if (game.me.brain) {
    game.onControl((_from, control) => {
      if (state.done) return;
      if (control === 'right') finish(true);
      if (control === 'wrong') finish(false);
    });
    game.onTimer(() => {
      if (!state.done) finish(null);
    });
    game.onEndRequested(() => {
      if (!state.done) finish(null);
    });
    if (!game.saved) game.timer.start('answer', game.settings.seconds * 1000);
    commit();
  } else {
    game.onView(draw);
  }
});

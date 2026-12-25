document.addEventListener('DOMContentLoaded', () => {
  SF.router.register('dashboard', el => SF.modules.dashboard.render(el));
  SF.router.register('items', el => SF.modules.items.render(el));
  SF.router.register('logs', el => SF.modules.logs.render(el));
  SF.router.register('settings', el => SF.modules.settings.render(el));
  SF.app.init();
});

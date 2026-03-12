// ===== O-Job Router =====
const Router = {
  currentRoute: 'login',
  params: {},
  history: [],

  navigate(route, params = {}) {
    this.history.push(this.currentRoute);
    this.currentRoute = route;
    this.params = params;
    if (window.app) window.app.render();
  },

  back() {
    if (this.history.length > 0) {
      this.currentRoute = this.history.pop();
      this.params = {};
      if (window.app) window.app.render();
    }
  },

  init() {
    if (Store.state.isLoggedIn && Store.state.mode) {
      if (Store.state.mode === 'seeker') {
        this.currentRoute = 'seeker-home';
      } else if (Store.state.mode === 'employer') {
        this.currentRoute = 'employer-home';
      } else if (Store.state.mode === 'admin') {
        this.currentRoute = 'admin';
      }
    } else if (Store.state.isLoggedIn) {
      this.currentRoute = 'mode-select';
    } else {
      this.currentRoute = 'login';
    }
  }
};

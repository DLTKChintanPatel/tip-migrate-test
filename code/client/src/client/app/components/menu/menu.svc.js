'use strict';

class MenuService {
  constructor ($http) { this.$http = $http; }

  static factory ($http) {
    return new MenuService($http);
  }
}

MenuService.factory.$inject = ['$http'];

export { MenuService };

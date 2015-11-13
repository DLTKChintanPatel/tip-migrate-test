'use strict';
import $log from 'hlog';

class MenuController {
  constructor (menuService) {
    this.menuService = menuService;
    $log.debug('MenuController constructor');
  }
}

MenuController.$inject = ['MenuService'];
export { MenuController };

'use strict';

import { MenuController } from './menu.ctrl';
import { MenuService } from './menu.svc';

let ctrl = MenuController;
let svc = MenuService.factory;

export { svc };
export { ctrl };

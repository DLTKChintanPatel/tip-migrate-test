'use strict';

import { HomeController } from './home.ctrl';
import { HomeService } from './home.svc';

let ctrl = HomeController;
let svc = HomeService.factory;

export { svc };
export { ctrl };

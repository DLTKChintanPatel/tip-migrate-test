'use strict';

import { GridService } from './grid.svc'
import { GridController } from './grid.ctrl'

let ctrl = GridController;
let svc = GridService.factory;

export { svc };
export { ctrl };

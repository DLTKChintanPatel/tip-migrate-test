'use strict';

import { GridController } from './grid.ctrl'
import { GridService } from './grid.svc'

let ctrl = GridController;
let svc = GridService.factory;

export { svc };
export { ctrl };

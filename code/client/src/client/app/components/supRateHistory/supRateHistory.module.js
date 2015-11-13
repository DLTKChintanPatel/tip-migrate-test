'use strict';

import { SupRateHistoryController } from './supRateHistory.ctrl';
import { SupRateHistoryService } from './supRateHistory.svc';

let ctrl = SupRateHistoryController;
let svc = SupRateHistoryService.factory;

export { svc };
export { ctrl };

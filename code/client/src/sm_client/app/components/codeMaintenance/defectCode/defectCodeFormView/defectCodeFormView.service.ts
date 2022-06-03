// LINT_TAG EE9AFAB2AF213764A26829CD969BDD0255E5F27EBAECC70DA16B0B2346EC1A9D
'use strict';

import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class DefectCodeFormViewService {
    angularDataService: AngularDataService

    constructor (  angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }
}

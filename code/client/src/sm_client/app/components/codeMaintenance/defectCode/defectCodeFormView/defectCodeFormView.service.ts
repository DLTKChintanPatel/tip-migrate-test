// LINT_TAG EE9AFAB2AF213764A26829CD969BDD0255E5F27EBAECC70DA16B0B2346EC1A9D
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class DefectCodeFormViewService {
    angularDataService: AngularDataService

    constructor () {
    }
}

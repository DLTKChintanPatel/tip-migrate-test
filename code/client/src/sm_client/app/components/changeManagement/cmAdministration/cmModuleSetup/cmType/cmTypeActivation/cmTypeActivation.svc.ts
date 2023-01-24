// LINT_TAG 70C7F81029CDE2B5D4DE883B091583DB65912C4DE295988F647F5793AE9420CA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeActivationService {
    constructor (private angularDataService: AngularDataService) { }
}
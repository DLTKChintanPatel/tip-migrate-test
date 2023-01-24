// LINT_TAG 2772CC4981C429A2B16A45D8B50697DB2137EFADF357734E0994B2F2AD494804
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeValidationService {
    constructor (private angularDataService: AngularDataService) { }
}
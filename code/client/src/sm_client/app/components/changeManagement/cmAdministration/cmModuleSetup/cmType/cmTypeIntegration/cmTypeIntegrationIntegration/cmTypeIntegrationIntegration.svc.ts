// LINT_TAG B43AED42C8EC6C51D8709FB3C16D3B50BD1EEA93C361E045612D42F68F1CCB3B
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeIntegrationIntegrationService {
    constructor(public angularDataService: AngularDataService) { }
}
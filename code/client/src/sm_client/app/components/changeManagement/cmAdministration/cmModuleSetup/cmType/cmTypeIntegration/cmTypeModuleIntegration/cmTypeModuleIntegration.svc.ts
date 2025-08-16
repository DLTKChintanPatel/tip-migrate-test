// LINT_TAG 29731D7FBB80BDB3646C6467505888D3694148235126B8D8DADEB50325B2B4A3
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeModuleIntegrationService {
    constructor(public angularDataService: AngularDataService) { }
}

'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeModuleIntegrationService {
    constructor(public angularDataService: AngularDataService) { }
}

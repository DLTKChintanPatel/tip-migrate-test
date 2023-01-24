// LINT_TAG 45C943929832137F9F99932CC807C424853D6991E9DD6D81CEBDCAF2B19AFAFA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeIntegrationService {
    constructor (private angularDataService: AngularDataService) { }
}
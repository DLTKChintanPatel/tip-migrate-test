// LINT_TAG EAE14EDEA61F1FB0B4FB925D64527D6D7A2A6E7B3F2C512CBC1AC875B3AE3050
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelationsService {
    constructor (private angularDataService: AngularDataService) {}
}
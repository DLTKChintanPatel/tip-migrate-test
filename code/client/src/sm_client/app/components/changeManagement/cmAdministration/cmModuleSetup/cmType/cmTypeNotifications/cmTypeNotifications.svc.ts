// LINT_TAG 2EE6275467DFDE0AD53EBBD214C25424C5E0D7CE6CD6FE940AAC24264B8CD969
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeNotificationsService {
    constructor (private angularDataService: AngularDataService) { }
}
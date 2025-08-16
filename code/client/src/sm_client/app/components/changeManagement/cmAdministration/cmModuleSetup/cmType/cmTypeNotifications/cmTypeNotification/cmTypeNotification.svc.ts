// LINT_TAG ED2C0B71D13575EB16CE0E06D35498390A08AAA13648BF70131101BED67FB6DA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeNotificationService {
    constructor(public angularDataService: AngularDataService) { }
}
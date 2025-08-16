'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class RskTypeNotificationsService {
    constructor(public angularDataService: AngularDataService) {}
}
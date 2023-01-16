'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})

export class workordertravellerService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
}
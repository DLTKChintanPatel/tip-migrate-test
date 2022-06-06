'use strict';


import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class ComplaintCodeListService {
    angularDataService: AngularDataService;
    
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

}
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class DmTypeVoidRevReassignService {
    constructor (private angularDataService: AngularDataService) {
    }
}
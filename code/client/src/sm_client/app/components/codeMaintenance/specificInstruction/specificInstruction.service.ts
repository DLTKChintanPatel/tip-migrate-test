// // 'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class SpecificInstructionService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.angularDataService.saveOrUpdateSpecificInstructionData(params).pipe(map(response => response.body ));
    }

}

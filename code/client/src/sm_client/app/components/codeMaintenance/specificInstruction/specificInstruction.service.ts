// // // LINT_TAG 4E4320F0AFCB568B02FC7F2B497EC40E03ED9E067374591E5ADCB5D4E25A9746
'use strict';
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

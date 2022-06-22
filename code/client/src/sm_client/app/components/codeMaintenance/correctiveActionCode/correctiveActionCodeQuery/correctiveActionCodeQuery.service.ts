'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CorrectiveActionCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionCodeListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class CorrectiveActionCodeQueryService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getCorrectiveActionCodeList(params: CorrectiveActionCodeListRequestDTO) {
        return this.angularDataService.getCorrectiveActionCodeList(params).pipe(
          map(response => response.body)
        );
    }
}
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { CorrectiveActionCodeUpdateRequestDTO } from "../../../../common/dataservice/dto/correctiveActionCodeUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})  
export class CorrectiveActionCodeFormViewService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateCorrectiveActionCode(params: CorrectiveActionCodeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateCorrectiveActionCode(params).pipe(
          map(response => response.body)
        );
    }
}
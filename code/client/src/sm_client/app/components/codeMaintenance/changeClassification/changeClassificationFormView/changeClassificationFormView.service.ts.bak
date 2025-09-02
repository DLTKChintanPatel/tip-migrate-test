'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {ChangeClassificationUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/changeClassificationUpdateRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})
  
export class ChangeClassificationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveChangeClassification(params: ChangeClassificationUpdateRequestDTO) {
        return this.angularDataService.saveUpdateChangeClassification(params)
            .pipe(map(response => response.body));
    }
}


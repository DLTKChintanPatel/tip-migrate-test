'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {KeywordRequestDTO} from "src/sm_client/app/common/dataservice/dto/keywordRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
  
export class KeyWordFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveKeywodFormView(params: KeywordRequestDTO) {
        return this.angularDataService.saveKeywodFormView(params);
            .pipe(map(response => response.body));
    }
}


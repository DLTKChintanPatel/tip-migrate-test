'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {SourceCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/sourceCodeUpdateRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})
  
export class SourceCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveSourceCode(params: SourceCodeUpdateRequestDTO) {
        return this.angularDataService.updateSaveSourceCode(params);
            .pipe(map(response => response.body));
    }
}


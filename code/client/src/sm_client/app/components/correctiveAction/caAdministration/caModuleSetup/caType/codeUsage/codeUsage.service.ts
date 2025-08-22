// LINT_TAG 7D2CFFAB7C44DA7F66957C101D21DC5BFCF2474649BD8EAEEAE38175696053C1
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaProcessCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caProcessCodeListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { StandardTextListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model';
import { Observable } from 'rxjs';
import { StandardTextListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextListResponseDTO.model';

@Injectable({
    providedIn: 'root',
})

export class CaTypeCodeUsageService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCaProcessCodeListForCodeUsage(params: CaProcessCodeListRequestDTO) {
        return this.angularDataService.getCaProcessCodeListForCodeUsage(params);
    }

    getStandardTextList(params: StandardTextListRequestDTO): Observable<StandardTextListResponseDTO> {
        return this.angularDataService.getStandardTextList(params).pipe(map(response => response.body));
    }

    getMemoText(params : MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
          map(response => response.body)
        );
    }
}

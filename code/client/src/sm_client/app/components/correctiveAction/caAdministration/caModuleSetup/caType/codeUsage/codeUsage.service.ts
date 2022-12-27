// LINT_TAG 7D2CFFAB7C44DA7F66957C101D21DC5BFCF2474649BD8EAEEAE38175696053C1
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { CaProcessCodeListRequestDTO } from '../../../../../../common/dataservice/dto/caProcessCodeListRequestDTO.model';
import { CaStdLinesRequestDTO } from '../../../../../../common/dataservice/dto/caStdLinesRequestDTO.model';
import { MemoRequestDTO } from '../../../../../../common/dataservice/dto/memoRequestDTO.model';
import { StandardTextListRequestDTO } from '../../../../../../common/dataservice/dto/standardTextListRequestDTO.model';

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

    getStandardTextList(params: StandardTextListRequestDTO) {
        return this.angularDataService.getStandardTextList(params).pipe(map(response => response.body));
    }

    getStandardText(params: CaStdLinesRequestDTO) {
        return this.angularDataService.getStandardText(params).pipe(map(response => response.body));
    }

    getMemoText(params : MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
          map(response => response.body)
        );
    }
}

// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiSkipLotTmplUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSkipLotTmplUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class RiSkipLotGeneralFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateSaveRiSkipLotTmpl(params: RiSkipLotTmplUpdateRequestDTO) {
        return this.angularDataService.updateSaveRiSkipLotTmpl(params).pipe(
            map(response => response.body)
        );
    }
}


// LINT_TAG AE7F0A1B6CBA738B1D2A4F7A465D2E7E1B54FCFBBFCF1C29CB4C3E27F0C7014C
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class DmHeaderPageGeneralService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(result => result.body));
    }
}

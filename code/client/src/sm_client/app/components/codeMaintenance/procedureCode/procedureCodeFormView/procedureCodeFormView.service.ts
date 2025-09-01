'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtCommCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCodeRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class ProcedureCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateProcedureCode(params : GtCommCodeRequestDTO) {
        return this.angularDataService.saveUpdateProcedureCode(params).pipe(
          map(response => response.body)
        );
    }
}


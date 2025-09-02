'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class ViewConsumableTransactionsFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(response => response.body)
        );
    }
}


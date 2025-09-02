'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { StandardDispositionUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardDispositionUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class StandardDispositionFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateStandardDisposition(params: StandardDispositionUpdateRequestDTO) {
        return this.angularDataService.saveUpdateStandardDisposition(params);
            .pipe(map(response => response.body));
    }

    getMemo(params : MemoRequestDTO) {
        return this.angularDataService.getMemo(params);
            .pipe(map(response => response.body));
    }
}


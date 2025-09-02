'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { DispositionCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dispositionCodeUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class DispositionCodeFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateDispositionCode(params: DispositionCodeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateDispositionCode(params);
            .pipe(map(response => response.body));
    }
}


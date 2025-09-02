'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CmVoidRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmVoidRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class CmVoidFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    voidCm(params: CmVoidRequestDTO) {
        return this.angularDataService.voidCm(params);
        .pipe(map(response => response.body));
    }
}


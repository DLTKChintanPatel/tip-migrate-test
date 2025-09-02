'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FmeVoidRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeVoidRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class FmeVoidFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    voidFme(params: FmeVoidRequestDTO) {
        return this.angularDataService.voidFme(params);
        .pipe(map(response => response.body));
    }
}


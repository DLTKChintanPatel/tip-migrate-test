'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RskVoidRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskVoidRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class RskVoidFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    voidRsk(params: RskVoidRequestDTO) {
        return this.angularDataService.voidRsk(params);
        .pipe(map(response => response.body));
    }
}


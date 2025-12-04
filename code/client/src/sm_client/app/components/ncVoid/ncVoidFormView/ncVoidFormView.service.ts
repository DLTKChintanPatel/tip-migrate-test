'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NcTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model';
import { NcVoidDTO } from 'src/sm_client/app/common/dataservice/dto/ncVoidDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class NcVoidFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    
    getNcType(params: NcTypeRequestDTO) {
        return this.angularDataService.nonconformanceGetNcType(params).pipe(
            map(response => response.body)
        );
    }

    voidNonconform(params: NcVoidDTO) {
        return this.angularDataService.voidNonconformance(params).pipe(
            map(response => response.body)
        );
    }
}


'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { CaVoidDTO } from 'src/sm_client/app/common/dataservice/dto/caVoidDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class CaVoidFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    voidCorrectiveAction(params: CaVoidDTO) {
        return this.angularDataService.voidCorrectiveAction(params).pipe(
            map(response => response.body)
        );
    }
}


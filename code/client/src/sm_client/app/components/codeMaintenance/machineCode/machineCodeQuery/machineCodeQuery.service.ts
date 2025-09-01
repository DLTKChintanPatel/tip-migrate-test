'use strict';

import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { SpcMachineListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/spcMachineListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class MachineCodeQueryService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }
    
    listSpcMachines(params : SpcMachineListRequestDTO ) {
        return this.angularDataService.listSpcMachines(params).pipe(
            map(response => response.body)
        )
    }
}
// LINT_TAG 1E7870236FB0746FD6E2D249B498A4A82BE283D8D81C18E962E6C588395AFE44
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
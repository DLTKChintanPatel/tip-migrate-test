// LINT_TAG 4E3BA654F2729C025085DC426690BCD8C720FBD2BCD4B9CA05F7B133D032FF2F
'use strict';

import { Injectable } from '@angular/core'
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { SpcMachineDeleteOrReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/spcMachineDeleteOrReactivateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class MachineCodeService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    deleteOrReactivateSpcMachine(params: SpcMachineDeleteOrReactivateRequestDTO) {
        return this.angularDataService.deleteOrReactivateSpcMachine(params)
            .pipe(map(response => response.body));
    }
}
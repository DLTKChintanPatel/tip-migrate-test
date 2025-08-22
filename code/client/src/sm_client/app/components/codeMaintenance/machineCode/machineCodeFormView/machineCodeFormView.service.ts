// LINT_TAG 94C19548F3C4224FD4B5CD97151F1DE15CE292395FA5C2ED50E6E6095CCF8C1
'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { SpcMachinesUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/spcMachineUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class MachineCodeFormViewService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateSpcMachine(params: SpcMachinesUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateSpcMachine(params).pipe(
            map(response => response.body)
        )
    }
}

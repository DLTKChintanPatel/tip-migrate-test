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

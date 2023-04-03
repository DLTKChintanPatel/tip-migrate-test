'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {updateGSerialAssignRequestDTO} from "../../../../common/dataservice/dto/updateGSerialAssignRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class TcManageIndentureConfigService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateGSerialAssign(params: updateGSerialAssignRequestDTO) {
        return this.angularDataService.updateGSerialAssign(params)
            .pipe(map(response => response.body));
    }
}
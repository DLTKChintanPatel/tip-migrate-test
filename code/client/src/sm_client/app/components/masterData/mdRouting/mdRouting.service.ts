// LINT_TAG 233F21834CACA8CD97FE699119AFC8A4187ECA1000802156E12576D3F5C27DB4
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { Observable } from "rxjs";
import { MdPwadminResponseDTO } from "src/sm_client/app/common/dataservice/dto/mdPwadminResponseDTO.model";

@Injectable({
    providedIn: 'root',
})
export class MdRoutingService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getModuleSetupDataForMD(params: ModuleSetupRequestDTO): Observable<MdPwadminResponseDTO> {
        return this.angularDataService.getModuleSetupDataForMD(params)
            .pipe(map(response => response.body));
    }

}

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TmParametersListRequestDTO } from "src/sm_client/app/common/dataservice/dto/tmParametersListRequestDTO.model";
import { TmSetupUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tmSetupUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class TmSetupService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    
    updateTmSetup(params: TmSetupUpdateRequestDTO) {
        return this.angularDataService.updateTmSetup(params).pipe(
            map(response => response.body)
        )
    }

    getTmParametersList(params: TmParametersListRequestDTO) {
        return this.angularDataService.getTmParametersList(params).pipe(
            map(response => response.body)
        )    
    }
}
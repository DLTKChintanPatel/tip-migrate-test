
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { ChangeAgentStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeAgentStatusRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class BusinessUnitLetterDistributionServiceService {

    constructor(private angularDataService: AngularDataService) {};


    getAgentDetail(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentDetail(params).pipe(
            map(response => response.body)
        )
    }

    changeAgentStatus(params: ChangeAgentStatusRequestDTO) {
        return this.angularDataService.changeAgentStatus(params).pipe(
            map(response => response.body)
        )
    }

}
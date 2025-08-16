
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "../../../../../common/dataservice/dto/agentsInfoRequestDTO.model";
import { ChangeAgentStatusRequestDTO } from "../../../../../common/dataservice/dto/changeAgentStatusRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class BusinessUnitLetterDistributionService {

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
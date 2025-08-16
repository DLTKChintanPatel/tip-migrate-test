import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "../../../../../../common/dataservice/dto/agentsInfoRequestDTO.model";



@Injectable({
    providedIn: 'root'
})
export class EmailIntegrationEscalationService {
    constructor(private angularDataService: AngularDataService) {};

    getAgentDetail(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentDetail(params).pipe(
            map(response => response.body)
        )
    }
}
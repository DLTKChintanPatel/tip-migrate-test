import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "../../common/dataservice/dto/agentsInfoRequestDTO.model";
import { ChangeAgentStatusRequestDTO } from "../../common/dataservice/dto/changeAgentStatusRequestDTO.model";
import { SecurityGroupSaveRequestDTO } from "../../common/dataservice/dto/securityGroupSaveRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class ConfigurationInterfaceService {

    constructor(private angularDataService: AngularDataService) {};

    saveOrUpdateSecurityGroup(params: SecurityGroupSaveRequestDTO) {
        return this.angularDataService.saveOrUpdateSecurityGroup(params).pipe(
            map(response => response.body)
        );
    }

    getAgentsInfo(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentsInfo(params).pipe(
            map(response => response.body)
        )
    }

    changeAgentStatus(params: ChangeAgentStatusRequestDTO) {
        return this.angularDataService.changeAgentStatus(params).pipe(
            map(response => response.body)
        )
    }
}
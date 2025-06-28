import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AgentProcessRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentProcessRequestDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { ChangeAgentStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeAgentStatusRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class RiWarningScheduleService {
    angularDataService: AngularDataService
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getAgentDetail(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentDetail(params).pipe(
            map(response => response.body)
        );
    }

    saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.saveAgentsInfo(params).pipe(
            map(response => response.body)
        );
    }

    runOnceAgentBackgroundProcessSendEmail(params: AgentProcessRequestDTO) {
        return this.angularDataService.runOnceAgentBackgroundProcessSendEmail(params).pipe(
            map(response => response.body)
        );
    }

    changeAgentStatus(params: ChangeAgentStatusRequestDTO) {
        return this.angularDataService.changeAgentStatus(params).pipe(
            map(response => response.body)
        );
    }

    getAgentServers() {
        return this.angularDataService.getAgentServers().pipe(
            map(response => response.body)
        );
    }
}

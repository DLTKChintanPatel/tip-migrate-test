import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { SmtpConnectionTestRequestDTO } from "src/sm_client/app/common/dataservice/dto/smtpConnectionTestRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";



@Injectable({
    providedIn: 'root'
})
export class EmailIntegrationSmtpConfigurationService {

    constructor(private angularDataService: AngularDataService) {};

    testSMTPConnection(params: SmtpConnectionTestRequestDTO) {
        return this.angularDataService.testSMTPConnection(params).pipe(
            map(response => response.body)
        )
    }

    validateAssignToData(params: NcBaseDTO, hideLoadPanel?: boolean) {
        return this.angularDataService.validateAssignToData(params, hideLoadPanel);
    }

    getAgentDetail(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentDetail(params).pipe(
            map(response => response.body)
        )
    }

    saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.saveAgentsInfo(params).pipe(
            map(response => response.body)
        )
    }

    getAgentServers() {
        return this.angularDataService.getAgentServers().pipe(
            map(response => response.body)
        )
    }
}
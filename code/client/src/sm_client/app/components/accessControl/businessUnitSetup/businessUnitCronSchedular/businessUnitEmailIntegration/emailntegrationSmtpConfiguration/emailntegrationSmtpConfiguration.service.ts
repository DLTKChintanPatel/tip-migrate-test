import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "../../../../../../common/dataservice/dto/agentsInfoRequestDTO.model";
import { NcBaseDTO } from "../../../../../../common/dataservice/dto/ncBaseDTO.model";
import { SmtpConnectionTestRequestDTO } from "../../../../../../common/dataservice/dto/smtpConnectionTestRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "../../../../../../common/dataservice/dto/updateAgentStatusViewRequestDTO.model";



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
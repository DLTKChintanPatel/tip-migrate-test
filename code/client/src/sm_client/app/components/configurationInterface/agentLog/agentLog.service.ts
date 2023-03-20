import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AgentProcessRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentProcessRequestDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { ChangeAgentStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeAgentStatusRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";


@Injectable({
    providedIn: 'root'
})
export class AgentLogService {

    constructor(private angularDataService: AngularDataService) {};

    getAgentLogGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment":      'left',
                "dataField":      'logDate',
                "caption":        lang.LOG_DATE,
                "dataType":       'datetime',
                "format":         "MM/dd/yyyy hh:mm:ss a",
                "width":          100,
                "allowSorting":   false,
                "allowFiltering": false,
                // "allowSearching": false
            },
            {
                "alignment":      'left',
                "dataField":      'logTrace',
                "caption":        lang.LOG_TRACE,
                "allowSorting":   false,
                "allowFiltering": false,
                // "allowSearching": false
            },
        ];
        return columns;
    }

    getAgentLog(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentLog(params).pipe(
            map(response => response.body)
        );
    }

    changeAgentStatus(params: ChangeAgentStatusRequestDTO) {
        return this.angularDataService.changeAgentStatus(params).pipe(
            map(response => response.body)
        )
    }

    runOnceAgentBackgroundProcessHostToStg(params: AgentProcessRequestDTO) {
        return this.angularDataService.runOnceAgentBackgroundProcessHostToStg(params).pipe(
            map(response => response.body)
        )
    }

    getAgentInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.getAgentInfo(params).pipe(
            map(response => response.body)
        )
    }

    forStopBackgroundProcessdAgent(params: AgentProcessRequestDTO) {
        return this.angularDataService.forStopBackgroundProcessdAgent(params).pipe(
            map(response => response.body)
        )
    }
}
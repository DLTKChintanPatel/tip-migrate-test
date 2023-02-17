import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";



export class AgentLogService {

    constructor(private angularDataService: AngularDataService) {};

    getAgentLogGridColumns(lang) {
        let columns = [
            {
                "alignment":      'left',
                "dataField":      'logDate',
                "caption":        lang.LOG_DATE,
                "dataType":       'datetime',
                "format":         "MM/dd/yyyy hh:mm:ss a",
                "width":          100,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false
            },
            {
                "alignment":      'left',
                "dataField":      'logTrace',
                "caption":        lang.LOG_TRACE,
                "allowSorting":   false,
                "allowFiltering": false,
                "allowSearching": false
            },
        ];
        return columns;
    }

    getAgentLog(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentLog(params).pipe(
            map(response => response.body)
        );
    }
}
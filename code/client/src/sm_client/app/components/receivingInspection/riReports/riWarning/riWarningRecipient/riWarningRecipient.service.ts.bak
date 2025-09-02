import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { LoginIdDetailListDTO } from "src/sm_client/app/common/dataservice/dto/loginIdDetailListDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class RiWarningRecipientService {
    angularDataService: AngularDataService
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'riWarningRecipientGrid1',
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID,
                "cellTemplate": 'loginViewTemplate',
                "editCellTemplate": 'loginEditTemplate',
                "validationRules": [
                    {
                        "type":    "required",
                        "message": lang.ENTER_VALID_LOGIN_ID
                    }
                ]
            },
            {
				"id":	'riWarningRecipientGrid2',
                "alignment":    'center',
                "dataField":    'firstName',
                "allowEditing": false,
                "caption":      lang.FIRST_NAME
            },
            {
				"id":	'riWarningRecipientGrid3',
                "alignment":    'center',
                "dataField":    'lastName',
                "allowEditing": false,
                "caption":      lang.LAST_NAME
            }
        ];
        return columns;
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

    getLoginIdDetailList(params: LoginIdDetailListDTO) {
        return this.angularDataService.getLoginIdDetailList(params).pipe(
            map(response => response.body)
        );
    }

}
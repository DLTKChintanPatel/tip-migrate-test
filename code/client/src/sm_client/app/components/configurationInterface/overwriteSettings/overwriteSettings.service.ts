import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetAgentOverwriteSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAgentOverwriteSettingsRequestDTO.model";
import { GetAgentOverwriteSettingsResponseDTO } from "src/sm_client/app/common/dataservice/dto/getAgentOverwriteSettingsResponseDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class overwriteSettingsService {

    constructor(private angularDataService: AngularDataService) {};

    saveAgentOverwriteSettings(params: GetAgentOverwriteSettingsResponseDTO) {
        return this.angularDataService.saveAgentOverwriteSettings(params).pipe(
            map(response => response.body)
        )
    }

    getAgentOverwriteSettings(params: GetAgentOverwriteSettingsRequestDTO) {
        return this.angularDataService.getAgentOverwriteSettings(params).pipe(
            map(response => response.body)
        )
    }

    getGridAgentOverwriteSettingsColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'keyField',
                "caption":      lang.KEY_FIELD,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'overwriteField',
                "caption":      lang.OVERWRITE_FIELD,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'keyValue',
                "caption":      lang.KEY_VALUE,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'overwriteSetting',
                "caption":   lang.OVERWRITE_SETTING,
                "lookup":    {
                    "dataSource": [
                        { "id": 0, "name": lang.ALLOW },
                        { "id": 1, "name": lang.ALLOW_EXCEPT_NULLS },
                        { "id": 2, "name": lang.DO_NOT_ALLOW },
                    ],
                    "valueExpr":   "id",
                    "displayExpr": "name"
                }
            },
        ];
        return columns;
    }

}
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DeleteGPlanApprTypeApprGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/deleteGPlanApprTypeApprGrpRequestDTO.model";
import { GPlanApprTypeApprGrpListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gPlanApprTypeApprGrpListRequestDTO.model";
import { SaveUpdateGPlanApprTypeApprGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveUpdateGPlanApprTypeApprGrpRequestDTO.model";
import { SaveUpdateGPlanningApprovalTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveUpdateGPlanningApprovalTypeRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class PlanningApprovalTypeFormViewService {
    constructor(private angularDataService: AngularDataService) {
    }

    getApprovalGroupRelationList(params: GPlanApprTypeApprGrpListRequestDTO) {
        return this.angularDataService.getGPlanApprovalGroupList(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateApprovalGroup(params: SaveUpdateGPlanApprTypeApprGrpRequestDTO) {
        return this.angularDataService.saveUpdateGPlanApprovalGroup(params).pipe(
            map(response => response.body)
        );
    }

    deleteApprovalGroup(params: DeleteGPlanApprTypeApprGrpRequestDTO) {
        return this.angularDataService.deleteGPlanApprovalGroup(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdatePlanningApprovalType(params: SaveUpdateGPlanningApprovalTypeRequestDTO) {
        return this.angularDataService.saveUpdateGPlanningApprovalType(params).pipe(
            map(response => response.body)
        );
    }

    getGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "caption": lang.ASSIGN_ORDER,
                'dataType': 'number',
                "allowEditing": true,
                "editorOptions": {
                    "min": -9999999999,
                    "max": 9999999999
                }
            },
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption": lang.APPROVAL_GROUP,
                "allowEditing": true,
                "cellTemplate": "approvalGroupViewTemplate",
                "editCellTemplate": "approvalGroupEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang.REVISED_BY,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass": 'readonly',
                'dataType': 'datetime',
                "format": 'MM/dd/yyyy hh:mm a',
            },
            {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption": lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass": 'readonly',
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang.BUSINESS_UNIT,
                "cssClass": 'readonly',
                "allowEditing": false
            },

        ];
        return columns;
    }
}
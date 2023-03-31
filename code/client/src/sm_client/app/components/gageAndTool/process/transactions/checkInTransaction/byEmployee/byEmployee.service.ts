// LINT_TAG DE27561635A60EAEE23A7D4825993C39F8FB7208982FB1CFF9CF1A7E0A9A52D7
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetAssetStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model";
import { GetAssetStatusListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListResponseDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { GtToolCriticalityRequestDTO } from "../../../../../../common/dataservice/dto/gtToolCriticalityRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class CheckInTransactionByEmployeeService {
    constructor(private angularDataService: AngularDataService) {
    }

    getAssetStatusList(request: GetAssetStatusListRequestDTO): Observable<GetAssetStatusListResponseDTO> {
        return this.angularDataService.getAssetStatusList(request);
    }

    listAssetCriticalityCode( params: GtToolCriticalityRequestDTO ) {
        return this.angularDataService.listAssetCriticality(params);
    }

    getTreeListColumns(lang: Map<string, string>): Array<TipTreeListColumn> {
        let columns: Array<TipTreeListColumn> = [
            {
                alignment: 'left',
                dataField: 'toolNum',
                caption: lang["ASSET_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang["DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'testStationNum',
                caption: lang["PARENT_TOOLNUMBER"]
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'outDate',
                caption: lang["DATE_TAKEN"]
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'calDueDate',
                caption: lang["DATE_NEXT_CALIBRATION_DUE"]
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'dueDate',
                caption: lang["DATE_OF_RETURN"]
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: lang["LOCATION_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang["WORK_ORDER"]
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang["PROJECT"]
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang["PART_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang["PART_DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang["PART_REVISION"]
            },
            {
                alignment: 'center',
                dataField: 'outEmployee',
                caption: lang["REQUESTING_EMPLOYEE"]
            },
            {
                alignment: 'center',
                dataField: 'firstName',
                caption: lang["FIRST_NAME"]
            },
            {
                alignment: 'center',
                dataField: 'lastName',
                caption: lang["LAST_NAME"]
            },
            {
                alignment: 'center',
                dataField: 'deptNum',
                caption: lang["DEPARTMENT_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'outLocation',
                caption: lang["OUT_STOCK_ROOM_LOCATION"]
            },
            
            {
                alignment: 'center',
                dataField: 'outStockRoom',
                caption: lang["OUT_STOCK_ROOM"]
            },
            {
                alignment: 'center',
                dataField: 'inLocation',
                caption: lang["IN_STOCK_ROOM_LOCATION"]
            },
            {
                alignment: 'center',
                dataField: 'outQty',
                caption: lang["OUT_QUANTITY"]
            },
            {
                alignment: 'center',
                dataField: '1',
                caption: lang["IN_QUANTITY"]
            },
            {
                alignment: 'center',
                dataField: 'unitOfMeasure',
                caption: lang["UNIT_OF_MEASURE"]
            },
            {
                alignment: 'center',
                dataField: 'maintenanceDetailsNeeded',
                caption: lang["MAINTENANCE_DETAILS_NEEDED"]
            },
            {
                alignment: 'center',
                dataType: 'boolean',
                dataField: 'maintenanceDetailsUpdated',
                caption: lang["MAINTENANCE_DETAILS_UPDATED"]
            },
            {
                alignment: 'center',
                dataField: 'gtStatusCode',
                caption: lang["ASSET_STATUS"]
            },
            {
                alignment: 'center',
                dataField: 'issuedToLocation',
                caption: lang["LAST_ISSUED_TO_LOCATION_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'toolCriticalityCode',
                caption: lang["TOOL_CRITICALITY_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'priority',
                caption: lang["PRIORITY"]
            },
            
        ];
        return columns;
    }

}

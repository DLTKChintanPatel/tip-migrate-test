// LINT_TAG EC313483BD401451271A23984AF89ED7C02AF28F4209717D5129272B5B0276A9
'use strict';

import { HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetToolsForLabelRequestDTO } from "src/sm_client/app/common/dataservice/dto/getToolsForLabelRequestDTO.model";
import { GetToolsForLabelResponseDTO } from "src/sm_client/app/common/dataservice/dto/getToolsForLabelResponseDTO.model";
import { SaveLabelDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model";
import { SaveLabelDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/saveLabelDataResponseDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { WorkOrderResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderResponseDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";

@Injectable({
    providedIn: 'root',
})
export class OutByEmployeeService {
    constructor(private angularDataService: AngularDataService) {
    }

    getTreeListColumns(lang: Map<string, string>): Array<TipTreeListColumn> {
        let columns: Array<TipTreeListColumn> = [ {
            "alignment": 'left',
            "dataField": 'toolNum',
            "caption":   lang['ASSET_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'toolNumDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'testStationNum',
            "caption":   lang['PARENT_TOOLNUMBER']
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'calDueDate',
            "caption":   lang['DATE_NEXT_CALIBRATION_DUE']
        },
        {
            "alignment": 'center',
            "dataField": 'location',
            "caption":   lang['STOCK_ROOM_LOCATION']
        },
        {
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang['PART_REVISION']
        },
        {
            "alignment": 'center',
            "dataField": 'unitOfMeasure',
            "caption":   lang['UNIT_OF_MEASURE']
        },
        {
            "alignment": 'center',
            "dataField": 'transOutDisplayMessage',
            "caption":   lang['TRANS_OUT_DISPLAY_MESSAGE']
        },
        {
            "alignment": 'center',
            "dataField": 'gtStatusCode',
            "caption":   lang['TOOL_STATUS']
        },
        {
            "alignment": 'center',
            "dataField": 'skillLevel',
            "caption":   lang['SKILL_LEVEL']
        },
        {
            "alignment": 'center',
            "dataField": 'recalcCalDue',
            "caption":   lang['RECALCULATE_CALIBRATION_DUE_DATE'],
            "dataType":  'boolean'
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'lastCalDate',
            "caption":   lang['LAST_CAL_DATE']
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'recalcCalStatusDate',
            "caption":   lang['RECALCULATE_CALIBRATION_STATUS_DATE']
        },
        {
            "alignment": 'center',
            "dataField": 'locationCode',
            "caption":   lang['LAST_ISSUED_TO_LOCATION_CODE']
        },
        {
            "alignment": 'center',
            "dataType":  'string',
            "dataField": 'locationCmnts',
            "caption":   lang['LOCATION_COMMENTS']
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang['PART_NUMBER']
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang['PART_DESCRIPTION']
        },
        /* {
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang['PART_REVISION']
        }, */
        {
            "alignment": 'center',
            "dataField": '1',
            "caption":   lang['IN_QUANTITY']
        }
        ];
        return columns;
    }

    getWorkOrder(params: WorkOrderRequestDTO): Observable<WorkOrderResponseDTO> {
        return this.angularDataService.getWorkOrder(params)
            .pipe(map(result => result.body));
    }

    saveLabelData(request: SaveLabelDataRequestDTO): Observable<SaveLabelDataResponseDTO> {
        return this.angularDataService.saveLabelData(request)
            .pipe(map(result => result.body));
    }

    getToolForLabelPrinting(request: GetToolsForLabelRequestDTO): Observable<GetToolsForLabelResponseDTO> {
        return this.angularDataService.getToolForLabelPrinting(request)
            .pipe(map(result => result.body));
    }

    getEmployeeCheckedOutColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang['TOOL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "caption":   lang['DATE_LAST_CALIBRATED']
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "caption":   lang['DATE_NEXT_CALIBRATION_DUE']
            }
        ];
        return columns;
    }
}

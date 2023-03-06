// LINT_TAG 726DA081BA2BF89D302760B45903654598B2C79EFD0D725DC123C0BB1DFA39D7
'use strict';

import { HttpResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SecGrpRelListRequestDTO } from "src/sm_client/app/common/dataservice/dto/secGrpRelListRequestDTO.model";
import { SecGrpToGtTypeRelResponseDTO } from "src/sm_client/app/common/dataservice/dto/secGrpToGtTypeRelResponseDTO.model";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";

@Injectable({
    providedIn: 'root',
})

export class outToTransferService {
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

    getSecGrpToGtTypeRelList(request: SecGrpRelListRequestDTO): Observable<SecGrpToGtTypeRelResponseDTO> {
        return this.angularDataService.getSecGrpToGtTypeRelList(request)
            .pipe(map(response => response.body));
    }
}

// LINT_TAG 5E8789337138F2BB18F35D15FC1B9891787781D67FF3D67AA1E30131D4479065
'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetSampleMethodToSampleSizeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getSampleMethodToSampleSizeListRequestDTO.model";
import { SampleMethodToSampleSizeSaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/sampleMethodToSampleSizeSaveOrUpdateRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class SampleMethodToSampleSizeFormViewService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getSampleMethodToSampleSizeList(params: GetSampleMethodToSampleSizeListRequestDTO) {
        return this.angularDataService.getSampleMethodToSampleSizeList(params)
        .pipe(map(response => response.body));
    }

    sampleMethodToSampleSizeSaveOrUpdate(params: SampleMethodToSampleSizeSaveOrUpdateRequestDTO) {
        return this.angularDataService.sampleMethodToSampleSizeSaveOrUpdate(params)
        .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [ {
            "alignment":    'center',
            "dataField":    'aql',
            "caption":      lang['AQL'],
            "allowEditing": true,
            "dataType":     'number'
        },
        {
            "alignment":    'center',
            "dataField":    'sampleCode',
            "caption":      lang['LOT_QUANTITY_CODE'],
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'sampleSize',
            "caption":      lang['SAMPLE_SIZE'],
            "allowEditing": true,
            "dataType":     'number'
        },
        {
            "alignment":    'center',
            "dataField":    'rejectQty',
            "caption":      lang['C_ALLOWABLE_DEFECTS'],
            "allowEditing": true,
            "dataType":     'number'
        },
        {
            "alignment":    'center',
            "dataField":    'samplePlanType',
            "caption":      lang['SAMPLE_PLAN_TYPE'],
            "allowEditing": true,
            "lookup":       {
                "dataSource": {
                    "store": [
                        { "key": "A", "value": "A" },
                        { "key": "V", "value": "V" } ],
                },
                "valueExpr":   'value',
                "displayExpr": 'key'
            }
        },
        {
            "alignment":    'center',
            "dataField":    'revisedBy',
            "caption":      lang['REVISED_BY'],
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'dateRevised',
            "caption":      lang['DATE_REVISED'],
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'businessUnit',
            "caption":      lang['BUSINESS_UNIT'],
            "allowEditing": false
        }
        ];
        return columns;
    }

}
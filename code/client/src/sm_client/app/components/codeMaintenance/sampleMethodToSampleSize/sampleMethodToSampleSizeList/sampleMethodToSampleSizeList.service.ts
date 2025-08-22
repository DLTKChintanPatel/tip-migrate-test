// LINT_TAG 981CE7D76B0E7B7EAA24BFE85E9D93E917E0E8B40E98B2E810D55F01A0D71971
'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class SampleMethodToSampleSizeListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [{
                alignment: 'center',
                dataField: 'planCode',
                caption: lang["SAMPLE_METHOD"]
            },
            {
				"id":	'sampleMethodToSampleSizeListGrid1',
                alignment: 'center',
                dataField: 'planName',
                caption: lang["DESCRIPTION"]
            },
            {
				"id":	'sampleMethodToSampleSizeListGrid2',
                alignment: 'center',
                dataField: 'planOrder',
                caption: lang["DISPLAY_ORDER"]
            },
            {
				"id":	'sampleMethodToSampleSizeListGrid3',
                alignment: 'center',
                dataField: 'samplForRiTrace',
                caption: lang["APPLIES_TO_RI"],
                calculateCellValue: (data) => {
                    if(data.samplForRiTrace == 'T' || data.samplForRiTrace == 'F') return data.samplForRiTrace;
                    return data.samplForRiTrace ? 'T' : 'F';
                }
            },
            {
                alignment: 'center',
                dataField: 'samplForIpTrace',
                caption: lang["APPLIES_TO_IP"],
                calculateCellValue: (data) => {
                    if(data.samplForIpTrace == 'T' || data.samplForIpTrace == 'F') return data.samplForIpTrace;
                    return data.samplForIpTrace ? 'T' : 'F';
                }
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"]
            },
        ]
        return columns;
    }
}
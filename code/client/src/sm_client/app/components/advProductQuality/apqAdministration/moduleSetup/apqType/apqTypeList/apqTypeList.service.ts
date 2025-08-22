// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class ApqTypeListService {
    angularDataService: AngularDataService

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getApqTypeList(params) {
        return this.angularDataService.getApqTypeList(params).pipe(map(response => response.body));
    }

    getApqTypeListCurrentGridColumns(lang) {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": 'type',
            "caption":   lang.APQ_TYPE
        },
        {
				"id":	'apqTypeListGrid1',
            "alignment": 'center',
            "dataField": 'typeDesc',
            "caption":   lang.DESCRIPTION
        },
        {
				"id":	'apqTypeListGrid2',
            "alignment": 'center',
            "dataField": 'typeOrder',
            "caption":   lang.DISPLAY_ORDER
        },
        {
				"id":	'apqTypeListGrid3',
            "alignment": 'center',
            "dataField": 'typeRev',
            "caption":   lang.REVISION,
            "cellTemplate": 'downloadModuleTypeSettingsTemplate'
        },
        {
				"id":	'apqTypeListGrid4',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
				"id":	'apqTypeListGrid5',
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'string',
            "caption":   lang.DATE_REVISED
        },
        {
				"id":	'apqTypeListGrid6',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }
}

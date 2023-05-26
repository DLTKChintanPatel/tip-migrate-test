// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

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
            "alignment": 'center',
            "dataField": 'typeDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'typeOrder',
            "caption":   lang.DISPLAY_ORDER
        },
        {
            "alignment": 'center',
            "dataField": 'typeRev',
            "caption":   lang.REVISION,
            "cellTemplate": 'downloadModuleTypeSettingsTemplate'
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "dataType":  'string',
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }
}

// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class CaTypeListService {
    angularDataService: AngularDataService

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCaTypeCurrentList(params) {
        return this.angularDataService.getCaTypeCurrentList(params).pipe(map(response => response.body));
    }

    getCaTypeListCurrentGridColumns(lang) {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": 'type',
            "cssClass":  "uppercase",
            "caption":   lang.CA_TYPE
        },
        {
				"id":	'caTypeListGrid1',
            "alignment": 'center',
            "dataField": 'typeDesc',
            "caption":   lang.DESCRIPTION
        },
        {
				"id":	'caTypeListGrid2',
            "alignment": 'center',
            "dataField": 'typeOrder',
            "caption":   lang.DISPLAY_ORDER
        },
        {
				"id":	'caTypeListGrid3',
            "alignment": 'center',
            "dataField": 'typeRev',
            "caption":   lang.REVISION,
            "cellTemplate": 'downloadModuleTypeSettingsTemplate'
        },
        {
				"id":	'caTypeListGrid4',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
				"id":	'caTypeListGrid5',
            "alignment": 'center',
            "dataField": 'revDateText',
            "dataType":  'string',
            "caption":   lang.DATE_REVISED
        },
        {
				"id":	'caTypeListGrid6',
            "alignment": 'center',
            "dataField": 'wcaAssignmnt',
            "caption":   lang.WCA_ASSIGNMENT
        },
        {
				"id":	'caTypeListGrid7',
            "alignment": 'center',
            "dataField": 'flwAssignmnt',
            "caption":   lang.FOLLOW_UP_ASSIGNMENT
        },
        {
				"id":	'caTypeListGrid8',
            "alignment": 'center',
            "dataField": 'waitClsAssignmnt',
            "caption":   lang.WAITING_CLOSURE_ASSIGNMENT
        },
        {
				"id":	'caTypeListGrid9',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        }
        ];
        return columns;
    }

    getAdditionalGridColumnsForHistory(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'caTypeListGrid10',
                "alignment": 'center',
                "dataField": 'caTypeExt.discrepancyDesc',
                "caption":   lang.DISCREPANCY_DESCRIPTION
            },
            {
				"id":	'caTypeListGrid11',
                "alignment": 'center',
                "dataField": 'caTypeExt.followUpDesc',
                "caption":   lang.FOLLOW_UP_COMMENTS_HYPHENATED
            }
        ];
        return columns;
    }
}

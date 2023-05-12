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
            "caption":   lang.CA_TYPE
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
            "dataField": 'revDateText',
            "dataType":  'string',
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'wcaAssignmnt',
            "caption":   lang.WCA_ASSIGNMENT
        },
        {
            "alignment": 'center',
            "dataField": 'flwAssignmnt',
            "caption":   lang.FOLLOW_UP_ASSIGNMENT
        },
        {
            "alignment": 'center',
            "dataField": 'waitClsAssignmnt',
            "caption":   lang.WAITING_CLOSURE_ASSIGNMENT
        },
        {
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
                "alignment": 'center',
                "dataField": 'caTypeExt.discrepancyDesc',
                "caption":   lang.DISCREPANCY_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeExt.followUpDesc',
                "caption":   lang.FOLLOW_UP_COMMENTS_HYPHENATED
            }
        ];
        return columns;
    }
}

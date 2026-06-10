import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class ApqVoidListService {
    constructor() { }

    getListGridColumns(lang: any) {
        let columns: Array<TipGridColumn> = [
            {
                "id": 'apqVoidListGrid1',
                "alignment": 'center',
                "dataField": 'apqnumber',
                "caption": lang["APQ_NUMBER"]
            },
            {
                "id": 'apqVoidListGrid2',
                "alignment": 'center',
                "dataField": 'apqType',
                "caption": lang["APQ_TYPE"]
            },
            {
                "id": 'apqVoidListGrid3',
                "alignment": 'center',
                "dataField": 'apqStatus',
                "caption": lang["APQ_STATUS"]
            },
            {
                "id": 'apqVoidListGrid4',
                "alignment": 'center',
                "dataField": 'apqPn',
                "caption": lang["PART_NUMBER"]
            },
            {
                "id": 'apqVoidListGrid5',
                "alignment": 'center',
                "dataField": 'apqPo',
                "caption": lang["PO_NUMBER"]
            },
            {
                "id": 'apqVoidListGrid6',
                "alignment": 'center',
                "dataField": 'apqSummary',
                "caption": lang["SUMMARY"]
            },
            {
                "id": 'apqVoidListGrid7',
                "alignment": 'center',
                "dataField": 'apqWhoResp',
                "caption": lang["ASSIGNED_TO"]
            },
            {
                "id": 'apqVoidListGrid8',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang["REVISED_BY"]
            },
            {
                "id": 'apqVoidListGrid9',
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang["DATE_REVISED"],
                "dataType": 'date'
            },
            {
                "id": 'apqVoidListGrid10',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}

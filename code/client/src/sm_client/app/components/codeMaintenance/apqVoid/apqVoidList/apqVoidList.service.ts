import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
  })
  export class ApqVoidListService {
 
    constructor() {
    }
    getListGridColumns(lang: Map<string, string>) {
      let columns : Array<TipGridColumn> = [
        {
            "alignment": 'center',
            "dataField": 'apqnumber',
            "caption":   lang["APQ_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'apqType',
            "caption":   lang["APQ_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'apqStatus',
            "caption":   lang["APQ_STATUS"]
        },
        {
            "alignment": 'center',
            "dataField": 'apqPn',
            "caption":   lang["PART_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'apqPo',
            "caption":   lang["PO_NUMBER"]
        },
        {
            "alignment": 'center',
            "dataField": 'apqSummary',
            "caption":   lang["SUMMARY"]
        },
        {
            "alignment": 'center',
            "dataField": 'apqWhoResp',
            "caption":   lang["ASSIGNED_TO"]
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang["REVISED_BY"]
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang["DATE_REVISED"],
            "dataType":  'date'
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        }
      ];
      return columns;
  }
}

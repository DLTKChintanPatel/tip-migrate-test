'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class RepairOrderListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang['REPAIR_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang['SERIAL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'problemDescription',
                "caption":   lang['PROBLEM_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang['CUSTOMER_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'serviceRequestNumber',
                "caption":   lang['SERVICE_REQUEST_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'requestType',
                "caption":   lang['REQUEST_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreated',
                "dataType":  'date',
                "caption":   lang['DATE_CREATED']
            },
            {
                "alignment": 'center',
                "dataField": 'dateClosed',
                "dataType":  'date',
                "caption":   lang['DATE_CLOSED']
            },
            {
                "alignment": 'center',
                "dataField": 'resolveByDate',
                "caption":   lang['RESOLVED_BY_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'promiseDate',
                "caption":   lang['PROMISE_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang['UNIT_OF_MEASURE']
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANITY']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyReceived',
                "caption":   lang['QUANTITY_RECEIVED']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyShipped',
                "caption":   lang['QUANTITY_SHIPPED']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyInWip',
                "caption":   lang['QUANTITY_IN_WIP']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang['DATE_MODIFIED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['WHO_MODIFIED']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ]
        return columns;
    }
}


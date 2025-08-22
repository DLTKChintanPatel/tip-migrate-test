'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class RepairOrderListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'repairOrderListGrid1',
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang['REPAIR_NUMBER']
            },
            {
				"id":	'repairOrderListGrid2',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
				"id":	'repairOrderListGrid3',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'repairOrderListGrid4',
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang['SERIAL_NUMBER']
            },
            {
				"id":	'repairOrderListGrid5',
                "alignment": 'center',
                "dataField": 'problemDescription',
                "caption":   lang['PROBLEM_DESCRIPTION']
            },
            {
				"id":	'repairOrderListGrid6',
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang['CUSTOMER_NUMBER']
            },
            {
				"id":	'repairOrderListGrid7',
                "alignment": 'center',
                "dataField": 'serviceRequestNumber',
                "caption":   lang['SERVICE_REQUEST_NUMBER']
            },
            {
				"id":	'repairOrderListGrid8',
                "alignment": 'center',
                "dataField": 'requestType',
                "caption":   lang['REQUEST_TYPE']
            },
            {
				"id":	'repairOrderListGrid9',
                "alignment": 'center',
                "dataField": 'dateCreated',
                "dataType":  'date',
                "caption":   lang['DATE_CREATED']
            },
            {
				"id":	'repairOrderListGrid10',
                "alignment": 'center',
                "dataField": 'dateClosed',
                "dataType":  'date',
                "caption":   lang['DATE_CLOSED']
            },
            {
				"id":	'repairOrderListGrid11',
                "alignment": 'center',
                "dataField": 'resolveByDate',
                "caption":   lang['RESOLVED_BY_DATE']
            },
            {
				"id":	'repairOrderListGrid12',
                "alignment": 'center',
                "dataField": 'promiseDate',
                "caption":   lang['PROMISE_DATE']
            },
            {
				"id":	'repairOrderListGrid13',
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang['UNIT_OF_MEASURE']
            },
            {
				"id":	'repairOrderListGrid14',
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANITY']
            },
            {
				"id":	'repairOrderListGrid15',
                "alignment": 'center',
                "dataField": 'qtyReceived',
                "caption":   lang['QUANTITY_RECEIVED']
            },
            {
				"id":	'repairOrderListGrid16',
                "alignment": 'center',
                "dataField": 'qtyShipped',
                "caption":   lang['QUANTITY_SHIPPED']
            },
            {
				"id":	'repairOrderListGrid17',
                "alignment": 'center',
                "dataField": 'qtyInWip',
                "caption":   lang['QUANTITY_IN_WIP']
            },
            {
				"id":	'repairOrderListGrid18',
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang['DATE_MODIFIED']
            },
            {
				"id":	'repairOrderListGrid19',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['WHO_MODIFIED']
            },
            {
				"id":	'repairOrderListGrid20',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ]
        return columns;
    }
}


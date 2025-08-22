// LINT_TAG 8E36DEFF7B336E92D0EA9AFE344E477BDEF122AE00229219C831DB1A3F2FE76C
'use strict';
import { Injectable } from "@angular/core";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class ManufacturerListService {
    constructor() {}

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [{
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang['MANUFACTURER']
            },
            {
				"id":	'manufacturerListGrid1',
                alignment: 'center',
                dataField: 'manufacturerDesc',
                caption: lang['DESCRIPTION']
            },
            {
				"id":	'manufacturerListGrid2',
                alignment: 'center',
                dataField: 'add1',
                caption: lang['ADDRESS_1']
            },
            {
				"id":	'manufacturerListGrid3',
                alignment: 'center',
                dataField: 'add2',
                caption: lang['ADDRESS_2']
            },
            {
				"id":	'manufacturerListGrid4',
                alignment: 'center',
                dataField: 'add3',
                caption: lang['ADDRESS_3']
            },
            {
				"id":	'manufacturerListGrid5',
                alignment: 'center',
                dataField: 'add4',
                caption: lang['ADDRESS_4']
            },
            {
				"id":	'manufacturerListGrid6',
                alignment: 'center',
                dataField: 'add5',
                caption: lang['ADDRESS_5']
            },
            {
				"id":	'manufacturerListGrid7',
                alignment: 'center',
                dataField: 'add6',
                caption: lang['ADDRESS_6']
            },
            {
				"id":	'manufacturerListGrid8',
                alignment: 'center',
                dataField: 'city',
                caption: lang['CITY']
            },
            {
				"id":	'manufacturerListGrid9',
                alignment: 'center',
                dataField: 'province',
                caption: lang['PROVINCE']
            },
            {
				"id":	'manufacturerListGrid10',
                alignment: 'center',
                dataField: 'county',
                caption: lang['COUNTY']
            },
            {
				"id":	'manufacturerListGrid11',
                alignment: 'center',
                dataField: 'state',
                caption: lang['STATE']
            },
            {
				"id":	'manufacturerListGrid12',
                alignment: 'center',
                dataField: 'zip',
                caption: lang['ZIP_CODE']
            },
            {
				"id":	'manufacturerListGrid13',
                alignment: 'center',
                dataField: 'country',
                caption: lang['COUNTRY']
            },
            {
				"id":	'manufacturerListGrid14',
                alignment: 'center',
                dataField: 'phone',
                caption: lang['PHONE_NUMBER']
            },
            {
				"id":	'manufacturerListGrid15',
                alignment: 'center',
                dataField: 'fax',
                caption: lang['FAX_NUMBER']
            },
            {
				"id":	'manufacturerListGrid16',
                alignment: 'center',
                dataField: 'enterpriseIdentifier',
                caption: lang['ENTERPRISE_IDENTIFIER']
            },
            {
				"id":	'manufacturerListGrid17',
                alignment: 'center',
                dataField: 'issuingAgencyCode',
                caption: lang['ISSUING_AGENCY_CODE']
            },
            {
				"id":	'manufacturerListGrid18',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            },

        ]
        return columns;
    }
}

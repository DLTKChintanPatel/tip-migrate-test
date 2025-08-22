'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class ExportLicenseListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicenseListGrid1',
                "alignment": 'center',
                "dataField": 'exportLicense',
                "caption":   lang['EXPORT_LICENSE']
            },
            {
				"id":	'exportLicenseListGrid2',
                "alignment": 'center',
                "dataField": 'exportLicenseDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'exportLicenseListGrid3',
                "alignment": 'center',
                "dataField": 'exportAgency',
                "caption":   lang['ISSUING_AGENCY']
            },
            {
				"id":	'exportLicenseListGrid4',
                "alignment": 'center',
                "dataField": 'exportDestCountry',
                "caption":   lang['DESTINATION_COUNTRY']
            },
            {
				"id":	'exportLicenseListGrid5',
                "alignment": 'center',
                "dataField": 'exportDatePrepared',
                "caption":   lang['DATE_PREPARED'],
                "dataType":  'date'
            },
            {
				"id":	'exportLicenseListGrid6',
                "alignment": 'center',
                "dataField": 'exportDateValid',
                "caption":   lang['LICENSE_VALID_UNTIL']
            },
            {
				"id":	'exportLicenseListGrid7',
                "alignment": 'center',
                "dataField": 'exportType',
                "caption":   lang['LICENSE_TYPE']
            },
            {
				"id":	'exportLicenseListGrid8',
                "alignment": 'center',
                "dataField": 'pmddtcCode',
                "caption":   lang['PM_DDTC_APPLICANT_REGISTRANT_CODE']
            },
            {
				"id":	'exportLicenseListGrid9',
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION']
            },
            {
				"id":	'exportLicenseListGrid10',
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang['DATE_REVISED'],
                "dataType":  'date'
            },
            {
				"id":	'exportLicenseListGrid11',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY'],
            },
            {
				"id":	'exportLicenseListGrid12',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
				"id":	'exportLicenseListGrid13',
                "alignment": 'center',
                "dataField": 'exportClassificationUs',
                "caption":   lang['EXPORT_CLASSIFICATION_US']
            },
            {
				"id":	'exportLicenseListGrid14',
                "alignment": 'center',
                "dataField": 'exportClassificationUk',
                "caption":   lang['EXPORT_CLASSIFICATION_UK']
            }
        ]
        return columns;
    }
}


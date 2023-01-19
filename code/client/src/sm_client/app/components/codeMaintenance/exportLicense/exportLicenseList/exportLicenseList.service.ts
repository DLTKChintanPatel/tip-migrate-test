'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class ExportLicenseListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'exportLicense',
                "caption":   lang['EXPORT_LICENSE']
            },
            {
                "alignment": 'center',
                "dataField": 'exportLicenseDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'exportAgency',
                "caption":   lang['ISSUING_AGENCY']
            },
            {
                "alignment": 'center',
                "dataField": 'exportDestCountry',
                "caption":   lang['DESTINATION_COUNTRY']
            },
            {
                "alignment": 'center',
                "dataField": 'exportDatePrepared',
                "caption":   lang['DATE_PREPARED'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'exportDateValid',
                "caption":   lang['LICENSE_VALID_UNTIL']
            },
            {
                "alignment": 'center',
                "dataField": 'exportType',
                "caption":   lang['LICENSE_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'pmddtcCode',
                "caption":   lang['PM_DDTC_APPLICANT_REGISTRANT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang['DATE_REVISED'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY'],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationUs',
                "caption":   lang['EXPORT_CLASSIFICATION_US']
            },
            {
                "alignment": 'center',
                "dataField": 'exportClassificationUk',
                "caption":   lang['EXPORT_CLASSIFICATION_UK']
            }
        ]
        return columns;
    }
}


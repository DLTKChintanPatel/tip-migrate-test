// Delete file
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SmSupplierRecoveryService {
    constructor(public angularDataService: AngularDataService) {}

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "caption":   lang['CA_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang['SITE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang['REFERENCE_DOCUMENT']
            },
            {
                "alignment": 'center',
                "dataField": 'smType',
                "caption":   lang['DOCUMENT_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'smnumber',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'smStatus',
                "caption":   lang['ENTERED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang['ENTERED_BY_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'smDateCreat',
                "dataType":  'date',
                "caption":   lang['DATE_ADDED']
            },
            {
                "alignment": 'center',
                "dataField": 'smDateReq',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

    getSmTypeListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang['SM_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['SM_TYPE_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang['TYPE_STYLE']
            },
            {
                "alignment": 'center',
                "dataField": 'smTypeClass',
                "caption":   lang['TYPE_CLASSIFICATION']
            }
        ];
        return columns;
    }
}
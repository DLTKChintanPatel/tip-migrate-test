import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SmCommodityService {
    constructor(public angularDataService: AngularDataService) {}

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'commRefNum',
                "caption":      lang['COMMODITY_CODE'],
                "cellTemplate": (container, options) => {
                    container[0].innerText = options.data.commRefNum ? options.data.commRefNum : "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'commDesc',
                "allowEditing": false,
                "caption":      lang['DESCRIPTION']
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang['SM_SUPPLIER_STATUS'],
                "cellTemplate": (container, options) => {
                    container[0].innerText = options.data.supplierStatus ? options.data.supplierStatus : "";
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cellTemplate": 'whoModifiedViewTemplate'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'datetime',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false
            }
        ];
        return columns;
    }
}
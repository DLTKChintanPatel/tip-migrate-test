import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { PurchasingDetailService } from '../purchasingDetail.service';

@Injectable({
    providedIn: 'root',
})

export class PoLineService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getClausesGridColumns(lang, isShipmentReadOnly, purchasingDetailService: PurchasingDetailService) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'poLineGrid1',
                "alignment":    'center',
                "dataField":    'releaseNumber',
                "allowEditing": false,
                "caption":      lang.RELEASE_NUM,
            },
            {
				"id":	'poLineGrid2',
                "alignment":    'center',
                "dataField":    'poLine',
                "allowEditing": false,
                "caption":      lang.PO_LINE_NUMBER,
            },
            {
				"id":	'poLineGrid3',
                "alignment":    'center',
                "dataField":    'shipmentNumber',
                "allowEditing": !isShipmentReadOnly,
                "caption":      lang.SHIPMENT_NUMBER,
            },
            {
				"id":	'poLineGrid4',
                "alignment": 'center',
                "dataField": 'clauseCode',
                "caption":   lang.CLAUSE_ID,
                "lookup": {
                    "dataSource": function (options) {
                        var dataSourceConfiguration = {
                            "store": purchasingDetailService.clauseList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'clauseCode',
                    "displayExpr": 'clauseCode'
                }
            },
            {
                "alignment": 'center',
                "dataField": 'clauseDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "allowEditing": false,
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT,
            }
        ];

        return columns;
    }
}
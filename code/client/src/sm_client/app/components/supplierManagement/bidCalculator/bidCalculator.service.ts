'use strict';
import { Injectable } from '@angular/core';
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BidCalculatorRating } from 'src/sm_client/app/common/dataservice/domain/bidCalculatorRating.model';
import { BidCalculatorRequestDTO } from 'src/sm_client/app/common/dataservice/dto/bidCalculatorRequestDTO.model';
import { GItemMasterPartInfoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gItemMasterPartInfoRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class BidCalculatorService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSupplierData(params: BidCalculatorRequestDTO) {
        return firstValueFrom(this.angularDataService.getSupplierData(params)
            .pipe(map(result => result.body)))
            .then(data => {
                lodash.forEach(data.siteRating, (value: BidCalculatorRating)=>{
                    if (value.rating) {
                        value['costFactor'] = Math.round(10000 / value.rating) / 100;
                    } else {
                        value['costFactor'] = 0;
                    }
                    lodash.forEach(params['supplierList'], (val)=>{
                        if (value['supplierId'] == val.supplierId) {
                            value.siteCode = val.siteCode;
                        }
                    });
                    if (value.siteCode == null) {
                        value.siteCode = "";
                    }
                });
                return data;
            });
    }

    getPartInfo(partNumber: string) {
        // sends a part number,
        // recieves if valid, and if valid gets part number description and commodity code
        // return {"partNumber": params.partNumber, "partNumberDescription" : "This is a test.", "commodityCode": "some code"}
        let userData = this.angularDataService.getUser().getUserData();
        let params: GItemMasterPartInfoRequestDTO = {
            "partNumber":         partNumber,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit
        };
        return firstValueFrom(this.angularDataService.getPartInfo(params).pipe(map(result => result.body)));
    }

    getGridColumns(lang: Map<string, string>, self: any) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'bidCalculatorGrid1',
                "alignment":    'center',
                "dataField":    'supplierId',
                "caption":      lang['SUPPLIER'],
                "allowEditing": false,
                "cellTemplate": "supplierIdViewTemplate",
                "editCellTemplate": "supplierIdEditTemplate"
            },
            {
				"id":	'bidCalculatorGrid2',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE'],
                "allowEditing": self.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? true : false,
                "cellTemplate": "siteCodeViewTemplate",
                "lookup":       {
                    "dataSource": function (options) {
                        var dataSourceConfiguration = {  
                            store: [] 
                        };  
                        if(options.data && options.data.siteCodeList) {
                            dataSourceConfiguration.store = options.data.siteCodeList
                        }
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   "siteCode",
                    "displayExpr": "siteCode"
                }
            },
            {
                "alignment":    'center',
                "dataField":    'supplierName',
                "caption":      lang['SUPPLIER_NAME'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'certified',
                "caption":      lang['CERTIFIED'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'boolean'
            },
            {
                "alignment":    'center',
                "dataField":    'ratingType',
                "caption":      lang['RATING_TYPE'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'rating',
                "dataType":  'number',
                "caption":      lang['RATING'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'costFactor',
                "dataType":  'number',
                "caption":      lang['COST_FACTOR'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'bidPrice',
                "dataType":  'number',
                "format":    "#,##0.##",
                "caption":   lang['BID_PRICE']
            },
            {
                "alignment":    'center',
                "dataField":    'relativeCost',
                "dataType":  'number',
                "caption":      lang['RELATIVE_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'adjustedCost',
                "dataType":  'number',
                "caption":      lang['ADJUSTED_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'certCreditAmount',
                "caption":      'certCreditAmount',
                "dataType":  'number',
                "allowEditing": false,
                "cssClass":     'readonly',
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'certCreditPercent',
                "caption":      'certCreditPercent',
                "dataType":  'number',
                "allowEditing": false,
                "cssClass":     'readonly',
                "visible":      false
            },
        ];
        return columns;
    }
}

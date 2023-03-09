'use strict';
import { Injectable } from '@angular/core';
import angular from 'angular';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BidCalculatorRating } from 'src/sm_client/app/common/dataservice/domain/bidCalculatorRating.model';
import { BidCalculatorRequestDTO } from 'src/sm_client/app/common/dataservice/dto/bidCalculatorRequestDTO.model';
import { BidCalculatorResponseDTO } from 'src/sm_client/app/common/dataservice/dto/bidCalculatorResponseDTO.model';
import { GItemMasterPartInfoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gItemMasterPartInfoRequestDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class BidCalculatorService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSupplierData(params: BidCalculatorRequestDTO) {
        //Sending List of supplierId s and a partNumber
        //Expecting a list of suppliers with
        // supplierId
        // supplierName
        // siteCodes
        // certified
        // ratingType
        // rating
        // certified discount value

        return this.angularDataService.getSupplierData(params)
            .pipe(map(result => result.body))
            .toPromise()
            .then(data => {
                angular.forEach(data.siteRating, function (value: BidCalculatorRating, key: number) {
                    if (value.rating) {
                        value['costFactor'] = Math.round(10000 / value.rating) / 100;
                    } else {
                        value['costFactor'] = 0;
                    }
                    angular.forEach(params['supplierList'], function (val, k) {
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
        return this.angularDataService.getPartInfo(params).pipe(map(result => result.body));
    }

    getGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'supplierId',
                "caption":      lang['SUPPLIER'],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE'],
                "allowEditing": false,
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
                "caption":      lang['RATING'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'costFactor',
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
                "caption":      lang['RELATIVE_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'adjustedCost',
                "caption":      lang['ADJUSTED_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'certCreditAmount',
                "caption":      'certCreditAmount',
                "allowEditing": false,
                "cssClass":     'readonly',
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'certCreditPercent',
                "caption":      'certCreditPercent',
                "allowEditing": false,
                "cssClass":     'readonly',
                "visible":      false
            },
        ];
        return columns;
    }
}

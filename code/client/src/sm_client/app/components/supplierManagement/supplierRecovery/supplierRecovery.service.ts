// LINT_TAG D675D75B18F0743827EAE8C053BBE1F13E2320E16D47408E8492078C70C59070
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SupplierRecoveryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getDelimiter() {
        return this.angularDataService.getSystemDelimiter();
    }

    getGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang["SUPPLIER"],
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang["CA_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'referenceDocument',
                "caption":   lang["REFERENCE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'documentType',
                "caption":   lang["DOCUMENT_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateAdded',
                "dataType":  'date',
                "caption":   lang["DATE_ADDED"],
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang["DESCRIPTION"],
            },
            {
                "alignment":    'center',
                "dataField":    'enteredBy',
                "caption":      lang["ENTERED_BY"],
                "cellTemplate": "enteredByViewTemplate"
                // (container, options) => {
                //     if (options.data.enteredBy) {
                //         container.append(`${options.data.enteredBy} `);
                //         container.append(thisCompile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownEnteredBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }

            },
            {
                "alignment": 'center',
                "dataField": 'enteredByName',
                "caption":   lang["ENTERED_BY_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'laborHours',
                "caption":   lang["LABOR_HOURS"],
            },
            {
                "alignment": 'center',
                "dataField": 'laborRate',
                "caption":   lang["LABOR_RATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'laborCost',
                "caption":   lang["LABOR_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'otherCost',
                "caption":   lang["OTHER_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'materialCost',
                "caption":   lang["MATERIAL_COST"],
            },
            {
                "alignment": 'center',
                "dataField": 'totalCost',
                "caption":   lang["TOTAL_COST"]
            },
            {
                "alignment": 'center',
                "dataField": 'recoveryStatus',
                "caption":   lang["RECOVERY_STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'recoveredAmount',
                "caption":   lang["RECOVERED_AMOUNT"]
            },
            {
                "alignment":    'center',
                "dataField":    'processedBy',
                "caption":      lang["PROCESSED_BY"],
                "cellTemplate": "procesedByViewTemplate"

                // (container, options) => {
                //     if (options.data.processedBy) {
                //         container.append(`${options.data.processedBy} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownProcessedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang["DATE_PROCESSED"]
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang["SITE_CODE"]
            }
        ];
        return columns;
    }



    getSpecificRemarks(params) {
        //Needs
        //businessUnit
        //moduleType
        //rStatus
        //mtsn
        params.moduleType = "CA";
        params.rStatus = "A";
        return this.angularDataService.getMemo(params).pipe(map(response => response.body ));
    }

    getSQMData(params) {
        return this.angularDataService.getSupplierRecovery(params).pipe(map(response => response.body ));
    }

    getSupplierRecoveryDocumentTypeList(params) {
        return this.angularDataService.getSupplierRecoveryDocumentTypeList(params).pipe(map(response => response.body ));
    }

}

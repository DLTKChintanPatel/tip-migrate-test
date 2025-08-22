// LINT_TAG D675D75B18F0743827EAE8C053BBE1F13E2320E16D47408E8492078C70C59070
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'supplierRecoveryGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang["SUPPLIER"],
            },
            {
				"id":	'supplierRecoveryGrid2',
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang["CA_NUMBER"],
            },
            {
				"id":	'supplierRecoveryGrid3',
                "alignment": 'center',
                "dataField": 'referenceDocument',
                "caption":   lang["REFERENCE_NUMBER"]
            },
            {
				"id":	'supplierRecoveryGrid4',
                "alignment": 'center',
                "dataField": 'documentType',
                "caption":   lang["DOCUMENT_TYPE"],
            },
            {
				"id":	'supplierRecoveryGrid5',
                "alignment": 'center',
                "dataField": 'dateAdded',
                "dataType":  'date',
                "caption":   lang["DATE_ADDED"],
            },
            {
				"id":	'supplierRecoveryGrid6',
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang["DESCRIPTION"],
            },
            {
				"id":	'supplierRecoveryGrid7',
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
				"id":	'supplierRecoveryGrid8',
                "alignment": 'center',
                "dataField": 'enteredByName',
                "caption":   lang["ENTERED_BY_NAME"]
            },
            {
				"id":	'supplierRecoveryGrid9',
                "alignment": 'center',
                "dataField": 'laborHours',
                "caption":   lang["LABOR_HOURS"],
            },
            {
				"id":	'supplierRecoveryGrid10',
                "alignment": 'center',
                "dataField": 'laborRate',
                "caption":   lang["LABOR_RATE"],
            },
            {
				"id":	'supplierRecoveryGrid11',
                "alignment": 'center',
                "dataField": 'laborCost',
                "caption":   lang["LABOR_COST"],
            },
            {
				"id":	'supplierRecoveryGrid12',
                "alignment": 'center',
                "dataField": 'otherCost',
                "caption":   lang["OTHER_COST"],
            },
            {
				"id":	'supplierRecoveryGrid13',
                "alignment": 'center',
                "dataField": 'materialCost',
                "caption":   lang["MATERIAL_COST"],
            },
            {
				"id":	'supplierRecoveryGrid14',
                "alignment": 'center',
                "dataField": 'totalCost',
                "caption":   lang["TOTAL_COST"]
            },
            {
				"id":	'supplierRecoveryGrid15',
                "alignment": 'center',
                "dataField": 'recoveryStatus',
                "caption":   lang["RECOVERY_STATUS"]
            },
            {
				"id":	'supplierRecoveryGrid16',
                "alignment": 'center',
                "dataField": 'recoveredAmount',
                "caption":   lang["RECOVERED_AMOUNT"]
            },
            {
				"id":	'supplierRecoveryGrid17',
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
				"id":	'supplierRecoveryGrid18',
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang["DATE_PROCESSED"]
            },
            {
				"id":	'supplierRecoveryGrid19',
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

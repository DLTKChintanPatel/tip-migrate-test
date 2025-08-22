// LINT_TAG 175E74D81C4B8585739BAEE83D187F27F8F7CBF3F47CCE86BD464C34F321ACF6
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SerialAssignService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    //
    getCustomerData ( params ) {
        return this.angularDataService.getCustomerData( params ).pipe(map(response => response.body ));
    }

    getWorkOrderData ( params ) {
        return this.angularDataService.getWorkOrder( params ).pipe(map(response => response.body ));
    }

    getPartData ( params ) {
        return this.angularDataService.getItemMaster( params ).pipe(map(response => response.body ));
    }

    getCustomerPartRel ( params ) {
        return this.angularDataService.getCustomerPartRel( params ).pipe(map(response => response.body ));
    }

    createTc ( params ) {
        return this.angularDataService.createTc( params ).pipe(map(response => response.body ));
    }

    getSerialAssign ( params ) {
        return this.angularDataService.getAssignedSerialNumbersForWorkOrder( params ).pipe(map(response => response.body ));
    }

    assignSerialNumbersToWO ( params ) {
        return this.angularDataService.assignSerialNumbersToWO( params ).pipe(map(response => response.body ));
    }

    autoGenerateSerialNumbers ( params ) {
        return this.angularDataService.autoGenerateSerialNumbers( params ).pipe(map(response => response.body ));
    }

    autoAssignCustSerialNumbers( params) {
        return this.angularDataService.autoAssignCustSerialNumbers(params).pipe(map(response => response.body ));
    }

    reassignSerialNumbersToWO ( params ) {
        return this.angularDataService.reassignSerialNumbersToWO( params ).pipe(map(response => response.body ));
    }

    unassignSerialNumbersFromWO ( params ) {
        return this.angularDataService.unassignSerialNumbersFromWO( params ).pipe(map(response => response.body ));
    }

    getTraceableBOMUpper ( params ) {
        return this.angularDataService.getTraceableBOMUpper( params ).pipe(map(response => response.body ));
    }

    getTraceableBOMLower ( params ) {
        return this.angularDataService.getTraceableBOMLower( params ).pipe(map(response => response.body ));
    }

    getConfigurationPartRev ( params ) {
        return this.angularDataService.getConfigurationPartRev( params ).pipe(map(response => response.body ));
    }

    getReassignListColumns ( lang: Map<string, string> ) : Array<TipGridColumn> {
        return [
            {
                "alignment":       "center",
                "dataField":       "serialNumber",
                "caption":         lang["SERIAL_NUMBER"],
                "allowEditing":    true,
                "validationRules": [ { "type": "required" } ]
            },
            {
                "alignment":       "center",
                "dataField":       "partNumber",
                "caption":         lang["PART_NUMBER"],
                "allowEditing":    true,
                "validationRules": [ { "type": "required" } ]
            },
            {
                "alignment":    "center",
                "dataField":    'prevWorkOrder',
                "caption":      lang["PREV_WO"],
                "allowEditing": false
            }
        ];
    }

    getSerialColumn ( lang: Map<string, string> ) : Array<TipGridColumn> {
        return [
            {
                "alignment": "center",
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"]
            }
        ];
    }

    getAssignListColumns ( lang: Map<string, string> ) : Array<TipGridColumn> {
        return [
            {
                "alignment":          "center",
                "dataField":          'configCreated',
                "caption":            lang["CONFIGURATION_CREATED"],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.configCreated == 'T' || data.configCreated == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang["ASSIGN_SERIALNUM"]
            },
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": "center",
                "dataField": 'itemType',
                "caption":   lang["ITEM_TYPE"]
            },
            {
                "alignment":          "center",
                "dataField":          'labelPrinted',
                "caption":            lang["LABEL_PRINTED"],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.labelPrinted == 'T' || data.labelPrinted == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment": "center",
                "dataField": 'custSerialNumber',
                "caption":   lang["CUSTOMER_SERIAL_NUMBER"]
            },
            {
                "alignment": "center",
                "dataField": 'assetId',
                "caption":   lang["ASSET_ID"]
            },
            {
                "alignment": "center",
                "dataField": 'locateCode',
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "alignment": "center",
                "dataField": 'contract',
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": "center",
                "dataField": 'contractLine',
                "caption":   lang["CONTRACT_LINE"]
            },
            {
                "alignment": "center",
                "dataField": 'customerNumber',
                "caption":   lang["CUSTOMER"]
            },
            {
                "alignment": "center",
                "dataField": 'concatenatedUid',
                "caption":   lang["CONCAT_UID"]
            },
            {
                "alignment": "center",
                "dataField": 'storedUid',
                "caption":   lang["STORED_UID"]
            }
        ];
    }

    getIntCustListColumns ( lang: Map<string, string>, custSnValidate ) : Array<TipGridColumn> {
        return [
            {
                "alignment":    "center",
                "dataField":    'serialNumber',
                "caption":      lang["ASSIGN_SERIALNUM"],
                "allowEditing": false
            },
            {
                "alignment":          "center",
                "dataField":          'custSerialNumber',
                "caption":            lang["CUSTOMER_SERIAL_NUMBER"],
                "allowEditing":       true,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    if (custSnValidate === 'N' || custSnValidate === 'O') {
                        columnHeader.append(lang["CUSTOMER_SERIAL_NUMBER"]);
                    } else {
                        columnHeader.append(`${lang["CUSTOMER_SERIAL_NUMBER"]}*`);
                        $(columnHeader).addClass("red-color");
                    }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'locateCode',
                "caption":      lang["LOCATION_CODE"],
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    'customerNumber',
                "caption":      lang["CUSTOMER"],
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    'contract',
                "caption":      lang["CONTRACT"],
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    'contractLine',
                "caption":      lang["CONTRACT_LINE"],
                "allowEditing": true
            },
            {
                "alignment": "center",
                "dataField": 'assetId',
                "caption":   lang["ASSET_ID"]
            },
        ];
    }

    getBomPartRevListColumns ( lang: Map<string, string> ) :  Array<TipGridColumn> {
        return [
            {
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            }

        ];
    }

}


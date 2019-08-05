// LINT_TAG 8E57BB3EADDA6A21484A94181C09F3096B5DAB5000347BBEC1D1B6375F2FC8E9
'use strict';
import $log from 'hlog';

class serialAssignService {
    constructor ( dataService ) {
        this.dataService = dataService;
        $log.info( "serialAssignService" );
    }

    //
    getCustomerData ( params ) {
        return this.dataService.getCustomerData( params ).then ( data => data.data );
    }

    getWorkOrderData ( params ) {
        return this.dataService.getWorkOrder( params ).then ( data => data.data );
    }

    getPartData ( params ) {
        return this.dataService.getItemMaster( params ).then ( data => data.data );
    }

    getCustomerPartRel ( params ) {
        return this.dataService.getCustomerPartRel( params ).then ( data => data.data );
    }

    createTc ( params ) {
        return this.dataService.createTc( params ).then ( data => data.data );
    }

    getSerialAssign ( params ) {
        return this.dataService.getAssignedSerialNumbersForWorkOrder( params ).then ( data => data.data );
    }

    assignSerialNumbersToWO ( params ) {
        return this.dataService.assignSerialNumbersToWO( params ).then ( data => data.data );
    }

    autoGenerateSerialNumbers ( params ) {
        return this.dataService.autoGenerateSerialNumbers( params ).then ( data => data.data );
    }

    autoAssignCustSerialNumbers( params) {
        return this.dataService.autoAssignCustSerialNumbers(params).then(data => data.data);
    }

    reassignSerialNumbersToWO ( params ) {
        return this.dataService.reassignSerialNumbersToWO( params ).then ( data => data.data );
    }

    unassignSerialNumbersFromWO ( params ) {
        return this.dataService.unassignSerialNumbersFromWO( params ).then ( data => data.data );
    }

    getTraceableBOMUpper ( params ) {
        return this.dataService.getTraceableBOMUpper( params ).then ( data => data.data );
    }

    getTraceableBOMLower ( params ) {
        return this.dataService.getTraceableBOMLower( params ).then ( data => data.data );
    }

    getConfigurationPartRev ( params ) {
        return this.dataService.getConfigurationPartRev( params ).then ( data => data.data );
    }

    getReassignListColumns ( lang ) {
        return [
            {
                "alignment":       "center",
                "dataField":       "serialNumber",
                "caption":         lang.SERIAL_NUMBER,
                "allowEditing":    true,
                "validationRules": [ { "type": "required" } ]
            },
            {
                "alignment":       "center",
                "dataField":       "partNumber",
                "caption":         lang.PART_NUMBER,
                "allowEditing":    true,
                "validationRules": [ { "type": "required" } ]
            },
            {
                "alignment":    "center",
                "dataField":    'prevWorkOrder',
                "caption":      lang.PREV_WO,
                "readOnly":     true,
                "allowEditing": false
            }
        ];
    }

    getSerialColumn ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            }
        ];
    }

    getAssignListColumns ( lang ) {
        return [
            {
                "alignment":          "center",
                "dataField":          'configCreated',
                "caption":            lang.CONFIGURATION_CREATED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.configCreated == 'T' || data.configCreated == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.ASSIGN_SERIALNUM
            },
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'itemType',
                "caption":   lang.ITEM_TYPE
            },
            {
                "alignment":          "center",
                "dataField":          'labelPrinted',
                "caption":            lang.LABEL_PRINTED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.labelPrinted == 'T' || data.labelPrinted == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment": "center",
                "dataField": 'custSerialNumber',
                "caption":   lang.CUSTOMER_SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'assetId',
                "caption":   lang.ASSET_ID
            },
            {
                "alignment": "center",
                "dataField": 'locateCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": "center",
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": "center",
                "dataField": 'contractLine',
                "caption":   lang.CONTRACT_LINE
            },
            {
                "alignment": "center",
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": "center",
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCAT_UID
            },
            {
                "alignment": "center",
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            }
        ];
    }

    getIntCustListColumns ( lang, custSnValidate ) {
        return [
            {
                "alignment":    "center",
                "dataField":    'serialNumber',
                "caption":      lang.ASSIGN_SERIALNUM,
                "readOnly":     true,
                "allowEditing": false
            },
            {
                "alignment":          "center",
                "dataField":          'custSerialNumber',
                "caption":            lang.CUSTOMER_SERIAL_NUMBER,
                "allowEditing":       true,
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    if (custSnValidate === 'N' || custSnValidate === 'O') {
                        columnHeader.append(lang.CUSTOMER_SERIAL_NUMBER);
                    } else {
                        columnHeader.append(`${lang.CUSTOMER_SERIAL_NUMBER}<span class="red-color">*</div>`);
                    }
                }
            },
            {
                "alignment":    "center",
                "dataField":    'locateCode',
                "caption":      lang.LOCATION_CODE,
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    'customerNumber',
                "caption":      lang.CUSTOMER,
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    'contract',
                "caption":      lang.CONTRACT,
                "allowEditing": true
            },
            {
                "alignment":    "center",
                "dataField":    'contractLine',
                "caption":      lang.CONTRACT_LINE,
                "allowEditing": true
            },
            {
                "alignment": "center",
                "dataField": 'assetId',
                "caption":   lang.ASSET_ID
            },
        ];
    }

    getBomPartRevListColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            }

        ];
    }

    static factory ( dataService ) {
        return new serialAssignService( dataService );
    }
}

serialAssignService.factory.$inject = [ 'dataService' ];

export default serialAssignService;

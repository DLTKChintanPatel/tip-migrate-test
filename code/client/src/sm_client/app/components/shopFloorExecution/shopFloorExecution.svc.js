// LINT_TAG 92C4BD97C44D8F51DA604D5A54559740714FF4889EB34BC29571892E47EDA4C7
'use strict';
import $log from 'hlog';

class ShopFloorExecutionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    validateUserSkillLevelForOperation ( request ) {
        return this.dataService.validateUserSkillLevelForOperation( request ).then( result => result.data );
    }

    getWitnessTransList ( params ) {//not used, for later witness work.
        return this.dataService.getWitnessTransList( params ).then( result ).then( result => result.data );
    }

    saveSFEWitnessData ( params ) {
        return this.dataService.saveSFEWitnessData( params ).then( result ).then( result => result.data );
    }

    getOpNonWitnessedAsssignedSN ( params ) {
        return this.dataService.getOpNonWitnessedAsssignedSN( params ).then( result ).then( result => result.data );
    }

    getOpWitnessedComplete ( params ) {
        return this.dataService.getOpWitnessedComplete( params ).then( result ).then( result => result.data );
    }

    getOpNonWitnessedSn ( params ) {
        return this.dataService.getOpNonWitnessedSn( params ).then( result ).then( result => result.data );
    }

    getOpWitnessTransList ( params ) {
        return this.dataService.getOpWitnessTransList( params ).then( result ).then( result=> result.data );
    }

    getOperationNotes ( request ) {
        return this.dataService.getOperationNotes( request ).then( result => result.data );
    }

    updateOperationNotes ( request ) {
        return this.dataService.updateOperationNotes( request ).then( result => result.data );
    }

    getCustomElementsSavedData ( request ) {
        return this.dataService.getCustomElementsSavedData( request ).then( result => result.data );
    }

    saveCustomElemenetsData ( request ) {
        return this.dataService.saveCustomElemenetsData( request ).then( result => result.data );
    }

    getMinStepSn ( request ) {
        return this.dataService.getMinStepSn( request ).then( result => result.data );
    }

    getOpListGridColumns ( lang ) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'operationStatus',
                "caption":      lang.OPERATION_STATUS,
                "cellTemplate": function ( container, options ) {
                    if ( options.data.ncFlagCount > 0 ) {
                        container.addClass( 'tip-red-background' );
                    } else if ( options.data.ncClosedFlagCount > 0 ) {
                        container.addClass( 'tip-purple-background' );
                    } else if ( options.data.operationStatus == "W" ) {
                        container.addClass( 'tip-light-blue-background' );
                    } else if ( options.data.operationStatus == "C" ) {
                        container.addClass( 'tip-green-background' );
                    } else if ( options.data.operationStatus == "S" && ( options.data.openFailchainNcCount > 0 ) ) {
                        container.addClass( 'tip-orange-background' );
                    } else if ( options.data.operationStatus == "S" ) {
                        container.addClass( 'tip-yellow-background' );
                    }
                    container[0].innerText = options.data.operationStatus ? options.data.operationStatus : "";
                },
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang.MFG_COMPLETION_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.ACCEPTED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.SCRAPPED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang.NCR_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang.TOTAL_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlInspection == 'T' || data.opControlInspection == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlManufacturing == 'T' || data.opControlManufacturing == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlOsp == 'T' || data.opControlOsp == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.reworkStep == 'T' || data.reworkStep == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'reqSfeWitness',
                "caption":   lang.SFE_OP_WITNESS_REQUIRED
            }
        ];
        return columns;
    }

    getAllCustomElements ( params ) {
        $log.info( "getAllCustomElements" );
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ShopFloorExecutionService( dataService );
    }
}

ShopFloorExecutionService.factory.$inject = [ 'dataService' ];
export default ShopFloorExecutionService;

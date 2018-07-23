'use strict';
import sfeWorkInstruction from '../sfeWorkInstruction.controller';
import $log from 'hlog';

class sfeWorkInstructionStepRelationController extends sfeWorkInstruction {
    constructor ( dataService, shopfloorexecutiondomain, sfeWorkInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, shopfloorexecutiondomain, sfeWorkInstructionStepRelationservice, $state,$stateParams, $q, $scope, $timeout );
        this.domain = shopfloorexecutiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'stepOrder',
                caption: lang.STEP_ORDER
            },
            {
                alignment: 'center',
                dataField: 'stepOrderDesc',
                caption: lang.STEP_ORDER_DESC
            },
            {
                alignment: 'center',
                dataField: 'stepOrderSub',
                caption: lang.SUB_STEP_ORDER
            },
            {
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'operationStatus',
                caption: lang.OPERATION_STATUS,
            },
            {
                alignment: 'center',
                dataField: 'altOperation',
                caption: lang.OPERATION_METHOD
            },
            {
                alignment: 'center',
                dataField: 'qtyAccepted',
                caption: lang.ACCEPTED_QTY
            },
            {
                alignment: 'center',
                dataField: 'qtyScrap',
                caption: lang.SCRAPPED_QTY
            },
            {
                alignment: 'center',
                dataField: 'qtyNcr',
                caption: lang.NCR_QTY
            },
            {
                alignment: 'center',
                dataField: 'qtyMfg',
                caption: lang.MFG_COMPLETION_QTY
            },
            {
                alignment: 'center',
                dataField: 'workOrderQty',
                caption: lang.TOTAL_QTY
            },
            {
                alignment: 'center',
                dataField: 'opControlInspection',
                caption: lang.INSPECTION,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'opControlManufacturing',
                caption: lang.MANUFACTURING,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'opControlOsp',
                caption: lang.OSP,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true)? true: false;
                    return cellvalue;
                },
            },
            {
                alignment: 'center',
                dataField: 'deptCode',
                caption: lang.DEPARTMENT_CODE
            },
            {
                alignment: 'center',
                dataField: 'workCenter',
                caption: lang.WORK_CENTER
            },
            {
                alignment: 'center',
                dataField: 'reworkStep',
                caption: lang.REWORK_STEP,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true)? true: false;
                    return cellvalue;
                }
            },
            {
                alignment: 'center',
                dataField: 'reworkType',
                caption: lang.REWORK_TYPE
            },
            {
                alignment: 'center',
                dataField: 'operationHours',
                caption: lang.OPERATION_HOURS
            },
            {
                alignment: 'center',
                dataField: 'altOperation',
                caption: lang.ALTERNATE_OPERATION
            },
            {
                alignment: 'center',
                dataField: 'priorityOverrideType',
                caption: lang.PRIORITY_OVERRIDE_TYPE
            } 
            
       ];
       return columns;
   }


}

export default sfeWorkInstructionStepRelationController;
'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';

class AuditIdentificationController extends AuditProcessController {
    constructor(auditIdentificationService, dataService, $state, $stateParams, $q, $scope) {
        super('auditIdentification', dataService, $state, $stateParams, $q, $scope);
        
        $("#auditList").removeClass("active");
        $("#auditIdentification").addClass("active");
         $("#auditIdentification").addClass("active");
        this.gridContainer = 'gridContainer';
        this.gridConfig = new GridController().getGridDefaultConfig(); 
        this.gridConfig['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfig['columns'] = [
                {
                    alignment: 'center',
                    dataField: 'sn',
                    caption: 'Serial Number',
                    visible: this.isSerailized
                }, {
                    alignment: 'center',
                    dataField: 'ncnumber',
                    caption: 'NC Number'
                }, {
                    alignment: 'center',
                    dataField: 'ncStatus',
                    caption: 'Status'
                }, {
                    alignment: 'center',
                    dataField: 'ncQtyNc',
                    caption: 'Quantity'
                }, {                    
                    alignment: 'center',
                    dataField: 'stepOrder',
                    caption: 'Operation'
                }, {
                    alignment: 'center',
                    dataField: 'operationCode',
                    caption: 'Operation Code'
                }, {
                    alignment: 'center',
                    dataField: 'subStepOrder',
                    caption: 'Sub Step Order'
                }, {
                    alignment: 'center',
                    dataField: 'ncDateCreat',
                    dataType: 'string',
                    caption: 'Date Started'
                }, {
                    alignment: 'center',
                    dataField: 'ncInspector',
                    caption: 'Started By'
                }, {
                    alignment: 'center',
                    dataField: 'ncDateCls',
                    dataType: 'string',
                    caption: 'Date Completed'
                }, {
                    alignment: 'center',
                    dataField: 'ncWhoResp',
                    caption: 'Assigned To'
                }
            ];

    }
}

export default AuditIdentificationController;

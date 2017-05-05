'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';

class AuditIdentificationController extends AuditProcessController {
    constructor(auditIdentificationService, dataService, $state, $stateParams, $q, $scope) {
        super('auditIdentification', dataService, $state, $stateParams, $q, $scope);
        
        $("#auditList").removeClass("active");
        $("#auditIdentification").addClass("active");
        $("#auditResults").removeClass("active");

   
        this.setProcessCodeListGridAndData();
        this.setCommodityCodeListGridAndData();
        this.setPartGroupListGridAndData();
        this.setPartNumberListGridAndData();
        
    }

    setProcessCodeListGridAndData(){
        this.gridContainerForProcessCodeList = 'gridContainer1';
        this.gridConfigForProcessCodeList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForProcessCodeList['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfigForProcessCodeList['columns'] = [
                {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Process Code'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Description'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Revised By'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Date Revised'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Business Unit'
                }, {                    
                    alignment: 'center',
                    dataField: '',
                    caption: 'Originating Business Unit'
                }
            ];
    }

    setCommodityCodeListGridAndData(){
        this.gridContainerForCommodityCodeList = 'gridContainer2';
        this.gridConfigForCommodityCodeList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForCommodityCodeList['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfigForCommodityCodeList['columns'] = [
                {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Commodity Code'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Description'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Revised By'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Date Revised'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Business Unit'
                }, {                    
                    alignment: 'center',
                    dataField: '',
                    caption: 'Originating Business Unit'
                }
            ];
    }

    setPartGroupListGridAndData(){
        this.gridContainerForPartGroupList = 'gridContainer3';
        this.gridConfigForPartGroupList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForPartGroupList['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfigForPartGroupList['columns'] = [
                {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Part Group'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Description'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Revised By'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Date Revised'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Business Unit'
                }, {                    
                    alignment: 'center',
                    dataField: '',
                    caption: 'Originating Business Unit'
                }
            ];
    }

    setPartNumberListGridAndData(){
        this.gridContainerForPartNumberList = 'gridContaine4';
        this.gridConfigForPartNumberList = new GridController().getGridDefaultConfig(); 
        this.gridConfigForPartNumberList['bindingOptions'] = {       //Set uncommon properties in Grid Config
                dataSource: 'vm.results'
        };
        this.gridConfigForPartNumberList['columns'] = [
                {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Part Number'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Description'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Revised By'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Date Revised'
                }, {
                    alignment: 'center',
                    dataField: '',
                    caption: 'Business Unit'
                }, {                    
                    alignment: 'center',
                    dataField: '',
                    caption: 'Originating Business Unit'
                }
            ];
    }
}

export default AuditIdentificationController;

// LINT_TAG BFEC5CC4D8E7CE41783621865AC6D43D5438473F03294205510E1DF38B3800F2
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller'
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

class ReceivingInspectionIdentificationController extends ReceivingInspectionController {
    constructor(receivingInspectionIdentificationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService) {
        super("receivingInspectionIdentification",receivingInspectionIdentificationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.receivingInspectionIdentificationService = receivingInspectionIdentificationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;

        let self = this;
        this.RIIdentDeliveryDateDetailGridConfig = this.listGetDeliveryDateDetailGridConfig(self);
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', function (event, arg) {
            
        });
    }

    listGetDeliveryDateDetailGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.receivingInspectionIdentificationService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            enabled: false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        };
        return gridConfig;
    }

}

export default ReceivingInspectionIdentificationController;

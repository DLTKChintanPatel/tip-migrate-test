// LINT_TAG 1F177F251107D151F955A9D75036591DEE573F8A1FAA78441D72439487AB7810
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
            self.initialize(self);
        });

        this.initialize(this);
    }

    initialize(me) {
        let params = {};
        let self = me;
        if (!self) {
            self = this;
        }
        params.risn = self.domain.currentSelectedRI.risn;
        params.businessUnit = self.userData.businessUnit;
        self.receivingInspectionIdentificationService.getRIIdent(params).then( data => {
            $log.info("getRIIdent results: ", data);
            if ( data.message ) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessRiIdent').modal('show');
            } else {
                self.domain.riIdentRec = data;
                self.record = angular.copy(self.domain.riIdentRec);
            }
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

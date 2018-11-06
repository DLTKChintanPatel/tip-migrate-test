// LINT_TAG 7FA78822329A6D45DBB7C8491A69CE04E503128C39FE1336BEEE85EFD190282B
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
        super("receivingInspectionIdentification",receivingInspectionIdentificationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.receivingInspectionIdentificationService = receivingInspectionIdentificationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;

        let self = this;
        this.RIIdentDeliveryDateDetailGridConfig = this.listGetDeliveryDateDetailGridConfig(self);
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', (event, arg) => {
            this.initializeRiIdentificationFields();
        });
        if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            this.initializeRiIdentificationFields();
        }
    }

    initializeRiIdentificationFields() {
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        this.receivingInspectionIdentificationService.getRIIdent(params).then( data => {
            $log.info("getRIIdent results: ", data);
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessRiIdent').modal('show');
            } else {
                this.domain.riIdentRec = data;
                this.record = angular.copy(this.domain.riIdentRec);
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

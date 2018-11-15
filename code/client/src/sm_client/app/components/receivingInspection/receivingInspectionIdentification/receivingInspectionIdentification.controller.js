// LINT_TAG 322FE29027AFEDA473252BBA9BA3CFF8CF23FFD4119B61559504E5C4F1DC385A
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

import {
    openPartCriticalityFindForm
} from '../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import {
    openProjectFindForm
} from '../../common/projectFindForm/projectFindForm.controller';
import {
    openContractFindForm
} from '../../common/contractFindForm/contractFindForm.controller';
import {
    openFactoryFindForm
} from '../../common/factoryFindForm/factoryFindForm.controller';
import {
    openProgramFindForm
} from '../../common/programFindForm/programFindForm.controller';
import {
    openWarehouseFindForm
} from '../../common/warehouseFindForm/warehouseFindForm.controller';
import {
    openLocationFindForm
} from '../../common/locationFindForm/locationFindForm.controller';
import {
    showInfoDrilldown
} from '../../common/infoDrilldownForm/infoDrilldownForm.controller';

import {openRISerialNumberModal} from '../receivingInspectionModals/RISerialNumber/RISerialNumber.controller';
class ReceivingInspectionIdentificationController extends ReceivingInspectionController {
    constructor(receivingInspectionIdentificationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService) {
        super("receivingInspectionIdentification", receivingInspectionIdentificationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.receivingInspectionIdentificationService = receivingInspectionIdentificationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;

        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);

        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.domain.currentSelectedRI.inspStatus == 'W' || !this.editAccessBasedOnModuleSetup;

        let self = this;
        this.RIIdentDeliveryDateDetailGridConfig = this.listGetDeliveryDateDetailGridConfig(self);
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', (event, arg) => {
            this.initializeRiIdentificationFields();
        });
        if (!this.objectIsEmpty(this.domain.currentSelectedRI) && this.domain.isIdentificationTabEdited == false) {
            this.initializeRiIdentificationFields();
        }
    }

    initializeRiIdentificationFields() {
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        this.receivingInspectionIdentificationService.getRIIdent(params).then(data => {
            $log.info("getRIIdent results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessRiIdent').modal('show');
            } else {
                data.riRecord.dateInsp = new Date(data.riRecord.dateInsp);
                data.partIsOnHold = data.partIsOnHold == 'T' ? true : false;
                data.riRecord.autoReceiver = data.riRecord.autoReceiver == 'T' ? true : false;
                data.riRecord.reinspect = data.riRecord.reinspect == 'T' ? true : false;
                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
            }
        });
        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.domain.currentSelectedRI.inspStatus == 'W';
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

    valueChanged() {
        this.domain.isIdentificationTabEdited = true;
        super.valueChanged();
    }

    // find form section

    openPartCriticalityFindForm() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode = rowData.partCriticalityCode;
        this.domain.modifiedRiIdentRec.partCriticalityDesc = rowData.description;
        this.valueChanged();
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }
    projectFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.wdsProject = rowData[0].project;
        this.valueChanged();
        angular.element('#projectQuery').modal('hide');
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }
    contractFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
        this.valueChanged();
        angular.element('#contractQuery').modal('hide');
    }

    openFactoryFindForm() {
        openFactoryFindForm(this);
    }
    factoryFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.factoryCode = rowData[0].factoryCode;
        this.valueChanged();
        angular.element('#factoryQuery').modal('hide');
    }

    openProgramFindForm() {
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
    }
    programFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.programCode = rowData[0].programCode;
        this.valueChanged();
    }

    openWarehouseFindForm() {
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }
    warehouseFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.warehouse = rowData.warehouse;
        this.valueChanged();
        angular.element('#warehouseQuery').modal('hide');
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
    }
    locationFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.location = rowData[0].locateCode;
        this.valueChanged();
        angular.element('#locationQuery').modal('hide');
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "drilldownType": type
            };
            showInfoDrilldown(this, caption, params)
        }
    }

    openAddOrRemoveSerialModal() {
        openRISerialNumberModal();
        this.scope.$broadcast('INITIALIZE_SERIAL_MODAL');
    }

    updateSerialList(data) {
        this.domain.modifiedRiIdentRec.serials = data;
        this.valueChanged();
    }

    reinspectRecord() {
        this.domain.modifiedRiIdentRec.riRecord.reinspect = true;
    }

}

export default ReceivingInspectionIdentificationController;

// LINT_TAG EBE83C16CCE4A99A59A19DE28501757AC3420C92B8BFE9AC136A6C1029C3CA3A
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../../receivingInspection.controller';
import {
    openFactoryFindForm
} from '../../../common/factoryFindForm/factoryFindForm.controller';

import {
    openLocationFindForm
} from '../../../common/locationFindForm/locationFindForm.controller';

import {
    openManufacturerFindForm
}
from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';

import {
    showInfoDrilldown
} from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class RIInitiationController extends ReceivingInspectionController {
    constructor(RIInitiationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("RIInitiation",RIInitiationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.RIInitiationService = RIInitiationService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.modalHeader = 'Set Inspection Parameter';
        let self = this;
        this.inspectionTypeList = ['F','L','P','E'];
        this.inspectionParams = {};
    }

    warningClickOk() {
        // nothing at the moment
    }

    clickOK() {
        this.parentscope[this.okfunction](this.inspectionParams);
        angular.element('#riinitiationmodal').modal('hide');
    }

    clickCancel() {

    }

    // find forms
    
    openFactoryFindForm() {
        openFactoryFindForm(this);
    }
    factoryFindFormGridClickOK(rowData) {
        this.inspectionParams.factoryCode = rowData[0].factoryCode;
        angular.element('#factoryQuery').modal('hide');
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
    }
    locationFindFormGridClickOK(rowData) {
        this.inspectionParams.location = rowData[0].locateCode;
        angular.element('#locationQuery').modal('hide');
    }

    openManufacturerFindForm() {
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }
    manufacturerFindFormGridClickOK(rowData) {
        this.inspectionParams.manufacturer = rowData[0].manufacturer;
        angular.element('#manufacturerQuery').modal('hide');
    }
    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.domain.currentSelectedRI.businessUnit,
                "drilldownType": type
            };
            showInfoDrilldown(this, caption, params)
        }
    }
}

export function openRIInitiationModal() {
    angular.element('#riinitiationmodal').modal('show');
}

export default RIInitiationController;

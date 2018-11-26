// LINT_TAG 8FD98EF9F532E26ABEB11FC0F37E4EC3D5E7A9BCD6BA1B2F6BD29A1B88F3CFCC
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

let childScope;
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
        this.setInspectParams();
        this.initializeUILayout();
        this.scope.$on('RECEIVING_INSPECTION_INITIALIZE_LAYOUT', () => {
            this.getDefaultUIConfig();
            this.assignUILayoutDataSources(this.criticalView);
        })
        childScope = this;
    }

    clickOK() {
        this.domain.initiationData = angular.copy(this.inspectionParams);
        this.parentscope[this.okfunction]();
    }

    clickCancel() {
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsCriticalView = {
            "connectWith": '#RIInitiationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateRIIdentification(self);
                        }
                        return i.id;
                    })
                    this.receiving = false;
                }
            }
        };
        if (this.userData.isWebAdmin == false) {
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
        }
    }

    initializeUILayout() {
        this.setInspectParams();
        this.siteCodeList = this.getSiteCode(this.inspectionParams.supplier);
        this.getDefaultUIConfig();
        this.initUISortingOptions();
        this.assignUILayoutDataSources(this.criticalView);
    }

    setInspectParams() {
        this.inspectionParams = {
            partRevision: this.domain.currentSelectedRI.partRevision,
            manufacturer: this.domain.currentSelectedRI.manufacturer,
            factoryCode: this.domain.currentSelectedRI.factoryCode,
            location: this.domain.currentSelectedRI.location,
            supplier: this.domain.currentSelectedRI.supplier,
            siteCode: this.domain.currentSelectedRI.siteCode,
            iitype: this.domain.currentSelectedRI.iitype,
            reinspect: this.domain.currentSelectedRI.reinspect == 'T' ? true : false,
        };
    }

    getDefaultUIConfig() {
        this.criticalView = [
            {
                "id": "partRevisionInitiation",
                "elementType": "input",
                "displayLabelID": "PART_REVISION",
                "isVisible": true,
                "isReadOnly": this.isFieldsReadOnly || this.domain.riSetup.allowModPartRev == 'F',
                "isRequired": false,
                "drawRedBorder": this.domain.drawRedBorderRiIdent['partRevision'],
                "dataSourceName": "inspectionParams",
                "maxlength": 255,
                "bindValue": "partRevision",
                "ngChangeEventName": "",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "manufacturerInitiation",
                "elementType": "searchableinput",
                "displayLabelID": "MANUFACTURER",
                "isVisible": true,
                "isReadOnly": this.isFieldsReadOnly,
                "isRequired": this.domain.riSetup.manufactrValidate == 'V',
                "drawRedBorder": this.domain.drawRedBorderRiIdent['manufacturer'],
                "dataSourceName": "inspectionParams",
                "maxlength": 255,
                "bindValue": "manufacturer",
                "ngChangeEventName": "",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "ngClickEventName": "openManufacturerFindForm"
            },
            {
                "id": "factoryCodeInitiation",
                "elementType": "searchableinput",
                "displayLabelID": "FACTORY_CODE",
                "isVisible": true,
                "isReadOnly": this.isFieldsReadOnly,
                "isRequired": this.domain.riSetup.factoryValidate == 'V',
                "drawRedBorder": this.domain.drawRedBorderRiIdent['factoryCode'],
                "dataSourceName": "inspectionParams",
                "maxlength": 255,
                "bindValue": "factoryCode",
                "ngChangeEventName": "",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "ngClickEventName": "openFactoryFindForm"
            },
            {
                "id": "locationInitiation",
                "elementType": "searchableinput",
                "displayLabelID": "LOCATION_CODE",
                "isVisible": true,
                "isReadOnly": this.isFieldsReadOnly,
                "isRequired": this.domain.riSetup.locationValidate == 'V',
                "drawRedBorder": this.domain.drawRedBorderRiIdent['location'],
                "dataSourceName": "inspectionParams",
                "maxlength": 255,
                "bindValue": "location",
                "ngChangeEventName": "",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "ngClickEventName": "openLocationFindForm"
            },
            {
                "id": "supplierInitiation",
                "elementType": "input",
                "displayLabelID": "SUPPLIER",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": this.domain.riSetup.supplierValidate == 'V',
                "drawRedBorder": this.domain.drawRedBorderRiIdent['supplier'],
                "dataSourceName": "inspectionParams",
                "maxlength": 255,
                "bindValue": "supplier",
                "ngChangeEventName": "",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isDrilldown": true,
                "drilldownClickEventName": "supplierDrillDownOpen"
            },
            {
                "id": "siteCodeInitiation",
                "elementType": "dropdown",
                "displayLabelID": "SITE_CODE",
                "isVisible": true,
                "isReadOnly": this.isFieldsReadOnly || this.domain.riSetup.lockSiteCode == 'T',
                "isRequired": this.domain.riSetup.supplierValidate == 'V' && this.domain.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
                "drawRedBorder": this.domain.drawRedBorderRiIdent['siteCode'],
                "dataSourceName": "inspectionParams",
                "maxlength": 255,
                "bindValue": "siteCode",
                "ngChangeEventName": "",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "dropdownselection" : this.siteCodeList
            },
            {
                "id": "iitypeInitiation",
                "elementType": "dropdown",
                "displayLabelID": "INSPECTION_TYPE",
                "isVisible": true,
                "isReadOnly": true,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "inspectionParams",
                "maxlength": 255,
                "bindValue": "iitype",
                "ngChangeEventName": "",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "dropdownselection": this.inspectionTypeList,
            },
            {
                "id": "reinspectInitiation",
                "elementType": "uiquerycheckbox",
                "displayLabelID": "REINSPECTION",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "inspectionParams",
                "maxlength": 255,
                "bindValue": "reinspect",
                "ngChangeEventName": "",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
        ];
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

    supplierDrillDownOpen() {
        // TODO: replace UNKNOWN with the correct value
        this.showInfoDrilldownFrom(this.inspectionParams.supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.UNKNOWN);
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
    childScope.initializeUILayout();
}

export default RIInitiationController;

// LINT_TAG 6541ED7D19679651724A172C20B204A13F6B102DD51D0221C6393D049629B2EF
'use strict';

import CmTypeController from '../cmType.controller';

class CmTypeActivationController extends CmTypeController {
    constructor(cmTypeActivationService, dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmTypeActivation", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);

        this.cmTypeActivationService = cmTypeActivationService;

        if (this.domain.timeOfDayWarn) {
            this.domain.timeOfDayWarn = false;
            this.doFocus("nextRunDate");
        }

        this.initializeDataFields();
    }

    initializeDataFields() {
        this.cmStyleList = [
            {
                "value": "documentManagementChangeRequest",
                "label": this.vari[0].DOCUMENT_MANAGEMENT_CHANGE_REQUEST
            },
            {
                "value": "engineeringChangeRequest",
                "label": this.vari[0].ENGINEERING_CHANGE_REQUEST
            },
            {
                "value": "manufacturingOrQualityChangeRequest",
                "label": this.vari[0].MANUFACTUING_OR_QUALITY_CHANGE_REQUEST
            },
            {
                "value": "manufacturingPlanChangeRequest",
                "label": this.vari[0].MANUFACTURING_PLAN_CHANGE_REQUEST
            },
            {
                "value": "standardChangeRequest",
                "label": this.vari[0].STANDARD_CHANGE_REQUEST
            },
            {
                "value": "supplierChangeRequest",
                "label": this.vari[0].SUPPLIET_CHANGE_REQUEST
            }
        ];
    }

    scheduleStatusChanged() {
        if (this.domain.currentSelectedRecord.scheduleAutomation == "M") {
            this.domain.currentSelectedRecord.nextRunDate = null;
        } else {
            this.domain.currentSelectedRecord.nextRunDate = new Date();
            this.domain.currentSelectedRecord.nextRunDate.setHours(1, 0, 0, 0);
        }
        this.dataModified();
    }
}

export default CmTypeActivationController;

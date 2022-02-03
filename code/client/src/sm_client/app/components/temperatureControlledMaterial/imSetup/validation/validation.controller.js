// LINT_TAG A8A546002214305A4C1F5E46C362ECF1243C32F6864515DC702029C4DC059531
'use strict';
import $log from 'hlog';
import ImSetupController from '../imSetup.controller';
import { openNotificationTemplateFindForm } from '../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class ValidationController extends ImSetupController {
    constructor(dataService, $state, imSetupDomain, $stateParams, $q, $scope, $location, $timeout, imSetupService, messageDialogBoxService) {
        super("validation", imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.parentScope = $scope.$parent.$parent.vm;
        this.imSetupService = imSetupService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.stockRoomLocationValidate =
        this.domain.currentSelectedRecord.stockRoomLocationValidate = this.domain.currentSelectedRecord.stockRoomLocationValidate || "O";
        this.olnvOptions = [ 'O', 'L', 'N', 'V' ];
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.matlOverConsNotifTemplate = template.description;
        }
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'TCM');
    }
}

export default ValidationController;

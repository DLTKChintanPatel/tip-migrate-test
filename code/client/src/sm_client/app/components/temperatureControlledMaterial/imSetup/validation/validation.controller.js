// LINT_TAG 1ECABD6017859FFFCF57EC1206EEAEE71EC9CA7DFB6912D8A1A4E1BCFD3A7FBC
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

        let self = this;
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

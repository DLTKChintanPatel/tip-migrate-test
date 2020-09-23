// LINT_TAG 5D5E412862A52610F49EDA493DFDD0F440E70620E6E50C07FABC2947C2D386E7
'use strict';

import ApqTypeController from '../../apqType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class ApqNotificationController extends ApqTypeController {
    constructor(apqNotificationService, dataService, $state, apqTypeDomain, $q, $scope, $location, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqNotification", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqNotificationService = apqNotificationService;
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'APQ');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.notifiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}

export default ApqNotificationController;
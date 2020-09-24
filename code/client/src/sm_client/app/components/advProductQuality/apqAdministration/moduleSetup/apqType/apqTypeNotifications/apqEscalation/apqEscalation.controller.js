// LINT_TAG 6199E95BA05F83CC1E867D0A75EE71347C09267A8504197F9BB97AAAF5EF96EC
'use strict';

import ApqTypeController from '../../apqType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class ApqEscalationController extends ApqTypeController {
    constructor(apqEscalationService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqEscalation", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqEscalationService = apqEscalationService;
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'APQ');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }
}

export default ApqEscalationController;
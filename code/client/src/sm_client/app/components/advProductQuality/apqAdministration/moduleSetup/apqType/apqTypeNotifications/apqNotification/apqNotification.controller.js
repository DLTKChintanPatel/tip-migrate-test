// LINT_TAG 8A967FA9F25162254861DCE2783A0831158BA135B50A539D6830E8AF47718690
'use strict';

import ApqTypeController from '../../apqType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class ApqNotificationController extends ApqTypeController {
    constructor(apqNotificationService, dataService, $state, apqTypeDomain, $q, $scope, $location, $timeout, apqTypeService, messageDialogBoxService) {
        super("apqNotification", apqTypeService, dataService, $state, apqTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.apqNotificationService = apqNotificationService;
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'APQ');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.apqTypeExt[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }
}

export default ApqNotificationController;
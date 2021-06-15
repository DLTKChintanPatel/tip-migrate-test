// LINT_TAG 6199E95BA05F83CC1E867D0A75EE71347C09267A8504197F9BB97AAAF5EF96EC
'use strict';

import RskTypeController from '../../rskType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class RskEscalationController extends RskTypeController {
    constructor(rskEscalationService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskEscalation", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.rskEscalationService = rskEscalationService;
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'RSK');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }
}

export default RskEscalationController;
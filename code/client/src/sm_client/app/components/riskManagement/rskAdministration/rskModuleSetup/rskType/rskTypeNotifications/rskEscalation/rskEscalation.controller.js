// LINT_TAG 7ACE744F88C2217D913E8FC6E319E9C37F2B6A00E370F44F61BC60293087F2F7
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
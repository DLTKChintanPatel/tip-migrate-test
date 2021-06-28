// LINT_TAG 5D5E412862A52610F49EDA493DFDD0F440E70620E6E50C07FABC2947C2D386E7
'use strict';

import RskTypeController from '../../rskType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class RskNotificationController extends RskTypeController {
    constructor(rskNotificationService, dataService, $state, rskTypeDomain, $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskNotification", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.rskNotificationService = rskNotificationService;
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'RSK');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.notifiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}

export default RskNotificationController;
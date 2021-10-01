// LINT_TAG 5D5E412862A52610F49EDA493DFDD0F440E70620E6E50C07FABC2947C2D386E7
'use strict';

import CmTypeController from '../../cmType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class CmNotificationController extends CmTypeController {
    constructor(cmNotificationService, dataService, $state, cmTypeDomain, $q, $scope, $location, $timeout, cmTypeService, messageDialogBoxService) {
        super("cmNotification", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.cmNotificationService = cmNotificationService;
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'CM');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.notifiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}

export default CmNotificationController;
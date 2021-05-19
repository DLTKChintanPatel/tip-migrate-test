// LINT_TAG 368518C61A554EF3463327BB263A6D51E58FCEE9F8EA47E21B908943679F5948
'use strict';

import FmeTypeController from '../../fmeType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class FmeNotificationController extends FmeTypeController {
    constructor(fmeNotificationService, dataService, $state, fmeTypeDomain, $q, $scope, $location, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeNotification", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeNotificationService = fmeNotificationService;
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'FME');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.notifiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}

export default FmeNotificationController;
// LINT_TAG 504E268F1C5D5510EB18EFE399EEB4C73B5139550CDBD06541A7E285C2315540
'use strict';

import RskTypeController from '../../rskType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class rskNotificationController extends RskTypeController {
    constructor(rskNotificationService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskNotification", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.rskNotificationService = rskNotificationService;
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'CA');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.rskTypeExt[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }
}

export default rskNotificationController;
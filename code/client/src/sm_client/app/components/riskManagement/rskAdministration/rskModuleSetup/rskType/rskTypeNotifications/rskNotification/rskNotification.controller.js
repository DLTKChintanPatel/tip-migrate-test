// LINT_TAG D1A05EC653DA5AACFA1F81FF3B3F5D5E3288D7EEED11247061050270695FDA6C
'use strict';

import RskTypeController from '../../rskType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class rskNotificationController extends RskTypeController {
    constructor(rskNotificationService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskNotification", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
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
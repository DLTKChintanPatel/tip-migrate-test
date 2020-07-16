// LINT_TAG D1A05EC653DA5AACFA1F81FF3B3F5D5E3288D7EEED11247061050270695FDA6C
'use strict';

import CaTypeController from '../../caType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class notificationController extends CaTypeController {
    constructor(notificationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("notification", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.notificationService = notificationService;
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        openNotificationTemplateFindForm(this, 'CA');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.caTypeExt[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }
}

export default notificationController;
// LINT_TAG 14F5C8D7E33B96C2E6E2D9379F26E31B4A70F7B20B5738DAFB14B18E1CB5920E
'use strict';
import $log from 'hlog';
import RskTypeController from '../../rskType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class RskEscalationController extends RskTypeController {
    constructor(rskEscalationService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskEscalation", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.rskEscalationService = rskEscalationService;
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

export default RskEscalationController;
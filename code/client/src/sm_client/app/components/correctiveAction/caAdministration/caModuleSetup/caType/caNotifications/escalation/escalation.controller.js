// LINT_TAG 14F5C8D7E33B96C2E6E2D9379F26E31B4A70F7B20B5738DAFB14B18E1CB5920E
'use strict';
import $log from 'hlog';
import CaTypeController from '../../caType.controller';
import { openNotificationTemplateFindForm } from '../../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class EscalationController extends CaTypeController {
    constructor(escalationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, caTypeService, messageDialogBoxService) {
        super("escalation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.timeout = $timeout;
        this.escalationService = escalationService;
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

export default EscalationController;
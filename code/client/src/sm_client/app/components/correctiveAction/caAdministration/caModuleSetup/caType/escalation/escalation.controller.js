// LINT_TAG B0390336270FFA4B3C97CE3BDA09752205F8466345089CBF2847CA516216495C
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';
import { openNotificationTemplateFindForm } from '../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class EscalationController extends CaTypeController {
    constructor(escalationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("escalation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.escalationService = escalationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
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
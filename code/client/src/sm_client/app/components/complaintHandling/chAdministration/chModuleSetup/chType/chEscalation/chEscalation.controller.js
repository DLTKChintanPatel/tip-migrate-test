// LINT_TAG C439CCE3E4C9EECAE3E67CE5884708DC499ACB6AAE491C5BEB0C96930986296E
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller';
import { openNotificationTemplateFindForm } from "../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller";

class ChTypeEscalationController extends ChTypeController {
    constructor(chTypeEscalationService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chTypeEscalation", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chEscalationService = chTypeEscalationService;
        this.parentScope = $scope.$parent.$parent;
        //let self = this;
    }

    openNotificationTemplateFindForm(dataField) {
        this.dataField = dataField;
        openNotificationTemplateFindForm(this, 'CH');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.chTypeExt[this.dataField] = template.description;
            this.dataModified();
        }
    }
}

export default ChTypeEscalationController;

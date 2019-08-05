// LINT_TAG 8D48D105A6DFDB9C57332688621F7B953CEE4E3E6E74EB5205E730E98D146A37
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

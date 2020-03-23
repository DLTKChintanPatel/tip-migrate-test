// LINT_TAG F73AA60A2436DB2FA4CAAE6263940EFEA266FD61BA9F31172118B9C182762692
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
        this.timeout = $timeout;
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

    validateNotificationTemplate(field) {
        if (!this.domain.currentSelectedRecord.caTypeExt[field]) {
            return;
        }
        let params = {
            "moduleType":   'CA',
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getNotificationTemplates(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                for (let item of templateList) {
                    if (this.domain.currentSelectedRecord.caTypeExt[field] == item.description) {
                        return;
                    }
                }
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $(`#${field}`).focus();
                    }, 0);
                });
            }
        });
    }
}

export default EscalationController;
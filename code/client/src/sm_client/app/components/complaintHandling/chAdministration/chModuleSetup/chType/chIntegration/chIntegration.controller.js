// LINT_TAG FA9E458C10B849085ED59116776DCAF02F04E92737E8D5B5F9648F6EF65E1A6C
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller';

class ChIntegrationController extends ChTypeController {
    constructor(chIntegrationService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chIntegration", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chIntegrationService = chIntegrationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.loadNcTypes();
    }

    loadNcTypes() {
        if (!this.domain.ncTypes) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "modLinkFrom":  "CH"
            };
            this.dataService.getNcTypeList(params).then(data=> {
                if (data.data.message) {
                    let warningMessage = this.getVariMessage(data.data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.ncTypes = data.data.ncTypeList.map(item => item.typeCode);
                }
            });
        }
    }
}

export default ChIntegrationController;
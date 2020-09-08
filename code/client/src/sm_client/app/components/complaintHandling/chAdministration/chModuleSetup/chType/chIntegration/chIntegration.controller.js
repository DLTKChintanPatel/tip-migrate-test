// LINT_TAG 9D6B0A063EF547AC20EBEDA697034B4D2AF9FDA21DCF83F20D8CBBB5EA78901A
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
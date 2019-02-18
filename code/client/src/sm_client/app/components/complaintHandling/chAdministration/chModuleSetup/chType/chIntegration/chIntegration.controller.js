// LINT_TAG F6CC26FD7E27563D057EC5F0DE1148AC704165A8404BF6BC0B4B3329D66DCAC8
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller'

class ChIntegrationController extends ChTypeController {
    constructor(chIntegrationService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chIntegration", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chIntegrationService = chIntegrationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.loadNcTypes();
    }

    loadNcTypes() {
        if(!this.domain.ncTypes) {
            let params = {
                businessUnit: this.userData.businessUnit
            }
            this.chIntegrationService.getNcTypeListForChildrenAndParentBU(params).then(data => {
                if(data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.ncTypes = data.ncTypeList.map(item => item.typeCode);
                }
            })
        }
    }
}

export default ChIntegrationController;
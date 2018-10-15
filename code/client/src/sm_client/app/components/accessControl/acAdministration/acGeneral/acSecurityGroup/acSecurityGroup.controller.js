// LINT_TAG D562ECF0A84081D94E164A6685E0956CDF611828EF97903592027F660A193148
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';

class AcSecurityGroupController extends ComponentController {
    constructor(name, dataService, acsecuritygroupdomain, acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = acsecuritygroupdomain;
        this.acsecuritygroupservice = acsecuritygroupservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();

    }

    cancelSecurityGroup(){}

    saveSecurityGroup(){}

    deleteSecurityGroup(){}

    addSecurityGroup(){}

    firstRecord(){}

    prevRecord(){}

    nextRecord(){}

    lastRecord(){}

}
export default AcSecurityGroupController;
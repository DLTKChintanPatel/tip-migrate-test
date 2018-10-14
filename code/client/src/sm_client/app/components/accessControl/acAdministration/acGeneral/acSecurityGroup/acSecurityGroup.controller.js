// LINT_TAG B3C91EDEB13CECC46BDA6D576DD6C1E036FA083B04C5E4C50F7ED3BCB00BEFF3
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
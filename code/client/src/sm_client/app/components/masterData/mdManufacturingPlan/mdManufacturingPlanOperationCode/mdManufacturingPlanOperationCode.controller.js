'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';


class MdManufacturingPlanOperationCodeController extends MdManufacturingPlanController {
    constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout,mdManufacturingPlanOperationCodeService, messageDialogBoxService) {
        super('mdManufacturingPlanOperationCode', dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain =  mdManufacturingPlanDomain;
        this.mdManufacturingPlanOperationCodeService = mdManufacturingPlanOperationCodeService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        let self = this
        
        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }
}

export default MdManufacturingPlanOperationCodeController;
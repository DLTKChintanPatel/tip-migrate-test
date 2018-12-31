// LINT_TAG DACD531FBC8AA2A45F4123726868ABB1D877FBF4E3A99FC17B5073CF65287F01
// 'use strict';
// import $log from 'hlog';
// import DocumentManagementController from '../documentManagement.controller';

// class DmEvaluationController extends DocumentManagementController {
//     constructor(dmEvaluationService, dataService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
//         super("dmEvaluation", dataService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
//         this.scope = $scope;
//         this.location = $location;
//         this.$state = $state;
//         this.dataService = dataService;
//         this.dmEvaluationService = dmEvaluationService;
//         this.vari = this.dataService.returnLanguage();
//         this.parentScope = $scope.$parent.$parent.vm;
//         let self = this;
//         this.timeout = $timeout;
//         this.name = name;
//         // this.scope.$on( 'UPDATE_LANG', function () {
//         //     self.vari = self.dataService.returnLanguage();
//         // } );
//     }
// }

// export default DmEvaluationController;

// LINT_TAG 75D60F8CE7E28F5FC1D1B2B2BE962BD51A73823CF891ABF965E1E5154FD7856F
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
//import { openCopyMultiNcForm } from '../../../common/copyMultiNcForm/copyMultiNcForm.controller';

class DmEvaluationController extends documentManagementController {
    constructor(dmEvaluationService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout, shopfloorexecutiondomain, $window) {
        super('dmEvaluation', dataService, documentManagementdomain, dmEvaluationService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);

        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmEvaluationService = dmEvaluationService;
        this.vari = this.dataService.returnLanguage();
        //this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.timeout = $timeout;
        this.name = name;

        
        this.fromState = $stateParams.fromState;
        //this.dmListService = dmListService;
        this.dmListGridContainer = 'dmListGridContainer';
        this.dmListGenericName = this.enums.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = (this.userData.restrictSupplier == null ? true : false);
        this.parentScope = $scope.$parent.$parent.vm;
        this.pivotGridConfig = null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.selectedCheckedStatus = null;
        this.repaintGrid = false;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        
        this.$compile = $compile;
        this.win = $window;
        this.additionalColumns = [];

    }
    
}

export default DmEvaluationController;
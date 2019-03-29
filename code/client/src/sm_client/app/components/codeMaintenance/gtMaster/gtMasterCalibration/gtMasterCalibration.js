// LINT_TAG 9258F5C3245A2DCFAAD3439D68643A150489266386B6C33143A5C87640098386
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterCalibrationComponent from './gtMasterCalibration.component';
import gtMasterCalibrationService from './gtMasterCalibration.svc';
import ProcedureCodeFindForm from '../../../common/procedureCodeFindForm/procedureCodeFindForm';
import AssetFamilyFindForm  from '../../../common/assetFamilyFindForm/assetFamilyFindForm';
import openSupplierFindForm from './../../../common/supplierFindForm/supplierFindForm';

let gtMasterCalibration = angular.module('gtMasterCalibration', [
	'ui.router','dx','ngSanitize','app.common', 'grid', ProcedureCodeFindForm.name, AssetFamilyFindForm.name, openSupplierFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastercalibration', {
                url: '/gtmastercalibration',
                template: '<gtmastercalibration></gtmastercalibration>'
            });
    })
.directive('gtmastercalibration', gtMasterCalibrationComponent)
.factory('gtMasterCalibrationService', gtMasterCalibrationService.factory);

export default gtMasterCalibration;

// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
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
.factory('gtmastercalibrationService', gtMasterCalibrationService.factory);

export default gtMasterCalibration;

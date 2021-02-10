// LINT_TAG 4E5C4C2705F0DF2CD505A57A1C2402A3AB9CF61F178043106D60B9CE1664F13D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterCalibrationComponent from './gtMasterCalibration.component';
import gtMasterCalibrationService from './gtMasterCalibration.svc';
import ProcedureCodeFindForm from '../../../common/procedureCodeFindForm/procedureCodeFindForm';
import AssetFamilyFindForm  from '../../../common/assetFamilyFindForm/assetFamilyFindForm';
import openSupplierFindForm from './../../../common/supplierFindForm/supplierFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let gtMasterCalibration = angular.module('gtMasterCalibration', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', ProcedureCodeFindForm.name, AssetFamilyFindForm.name, openSupplierFindForm.name, 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastercalibration', {
                "url":      '/gtmastercalibration',
                "template": '<gtmastercalibration></gtmastercalibration>'
            });
    })
    .directive('gtmastercalibration', gtMasterCalibrationComponent)
    .factory('gtMasterCalibrationService', gtMasterCalibrationService.factory);

export default gtMasterCalibration;

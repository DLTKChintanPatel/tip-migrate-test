// LINT_TAG 3E254996F362835ECF1A9028286B73FDB12CCD5D255450454CF023CDB5452B4E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterToolStatusComponent from './gtMasterToolStatus.component';
import gtMasterToolStatusService from './gtMasterToolStatus.svc';
import CriticalityCodeFindForm from '../../../common/criticalityCodeFindForm/criticalityCodeFindForm';
import AssetLimitaionFindForm from '../../../common/assetLimitaionFindForm/assetLimitaionFindForm';
import LocationFindForm from '../../../common/locationFindForm/locationFindForm';
import DepartmentFindForm from '../../../common/contractFindForm/contractFindForm';

let gtMasterToolStatus = angular.module('gtMasterToolStatus', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', CriticalityCodeFindForm.name, AssetLimitaionFindForm.name, LocationFindForm.name, DepartmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastertoolstatus', {
                "url":      '/gtmastertoolstatus',
                "template": '<gtmastertoolstatus></gtmastertoolstatus>'
            });
    })
    .directive('gtmastertoolstatus', gtMasterToolStatusComponent)
    .factory('gtMasterToolStatusService', gtMasterToolStatusService.factory);

export default gtMasterToolStatus;

// LINT_TAG EB42BB2AB346B323879E1D0EC391705B9D1F07478F7D06A013AA2D2FA28D5C56
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterToolStatusComponent from './gtMasterToolStatus.component';
import gtMasterToolStatusService from './gtMasterToolStatus.svc';
import CriticalityCodeFindForm from '../../../common/criticalityCodeFindForm/criticalityCodeFindForm';
import AssetLimitaionFindForm from '../../../common/assetLimitaionFindForm/assetLimitaionFindForm';
import LocationFindForm from '../../../common/locationFindForm/locationFindForm';
let gtMasterToolStatus = angular.module('gtMasterToolStatus', [
	'ui.router','dx','ngSanitize','app.common', 'grid', CriticalityCodeFindForm.name, AssetLimitaionFindForm.name, LocationFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastertoolstatus', {
                url: '/gtmastertoolstatus',
                template: '<gtmastertoolstatus></gtmastertoolstatus>'
            });
    })
.directive('gtmastertoolstatus', gtMasterToolStatusComponent)
.factory('gtMasterToolStatusService', gtMasterToolStatusService.factory);

export default gtMasterToolStatus;

// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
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
.factory('gtmastertoolstatusService', gtMasterToolStatusService.factory);

export default gtMasterToolStatus;

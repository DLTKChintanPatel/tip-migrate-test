// LINT_TAG C72A060B9700C5BA9A16269642656CB8CD53D053C618A040C336E2E8A3204CB9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterTestStationComponent from './gtMasterTestStation.component';
import gtMasterTestStationService from './gtMasterTestStation.svc';
import  assetNumberFindFormModule  from '../../../common/assetNumberFindForm/assetNumberFindForm';

let gtMasterTestStation = angular.module('gtMasterTestStation', [
	'ui.router','dx','ngSanitize','app.common', 'grid', assetNumberFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterteststation', {
                url: '/gtmasterteststation',
                template: '<gtmasterteststation></gtmasterteststation>'
            });
    })
.directive('gtmasterteststation', gtMasterTestStationComponent)
.factory('gtMasterTestStationService', gtMasterTestStationService.factory);

export default gtMasterTestStation;
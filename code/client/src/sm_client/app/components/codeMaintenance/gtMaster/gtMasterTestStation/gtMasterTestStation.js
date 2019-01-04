// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterTestStationComponent from './gtMasterTestStation.component';
import gtMasterTestStationService from './gtMasterTestStation.svc';

let gtMasterTestStation = angular.module('gtMasterTestStation', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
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
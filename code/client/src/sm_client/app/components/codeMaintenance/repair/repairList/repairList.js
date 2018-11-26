// LINT_TAG A745BE9C0C1C7DCC29E88763A9E138A6A5268B5016528BECEC8479841ACF10C9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairListComponent from './repairList.component';
import repairListService from './repairList.svc';

let repairList = angular.module('repairList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repair.repairlist', {
                url: '/repairlist',
                template: '<repairlist></repairlist>'
            });
    })
.directive('repairlist', repairListComponent)
.factory('repairListService', repairListService.factory);

export default repairList;

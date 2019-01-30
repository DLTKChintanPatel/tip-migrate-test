// LINT_TAG B0502AC465463EFA58290A76DB035CDCC52E781C6EFA6179F90B7BD8C7CC7AC0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairOrderQueryComponent from './repairOrderQuery.component';
import repairOrderQueryService from './repairOrderQuery.svc';

let repairOrderQuery = angular.module('repairOrderQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repairorder.repairorderquery', {
                url: '/repairorderquery',
                template: '<repairorderquery></repairorderquery>'
            });
    })
.directive('repairorderquery', repairOrderQueryComponent)
.factory('repairOrderQueryService', repairOrderQueryService.factory);

export default repairOrderQuery;
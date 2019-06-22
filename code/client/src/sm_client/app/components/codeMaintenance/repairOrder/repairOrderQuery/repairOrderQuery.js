// LINT_TAG 1C8C0C56726917C34E33F3CFA7DDD40FE51818137A92ED79288C77093A5F90CD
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
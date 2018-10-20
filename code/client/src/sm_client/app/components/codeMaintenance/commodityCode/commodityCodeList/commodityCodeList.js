// LINT_TAG 1BDDA378D30BFDAA698B529D6C8385F3635C5D628B40F689564185D62F009443
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commodityCodeListComponent from './commodityCodeList.component';
import commodityCodeListService from './commodityCodeList.svc';

let commodityCodeList = angular.module('commodityCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode.commoditycodelist', {
                url: '/commoditycodelist',
                template: '<commoditycodelist></commoditycodelist>'
            });
    })
.directive('commoditycodelist', commodityCodeListComponent)
.factory('commodityCodeListService', commodityCodeListService.factory);

export default commodityCodeList;

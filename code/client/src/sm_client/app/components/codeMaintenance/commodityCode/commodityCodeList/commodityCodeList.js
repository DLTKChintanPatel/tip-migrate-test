// LINT_TAG 31F26EBE644E475386B5AE021333E763843A1C18628A73D744607D7A773F2691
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

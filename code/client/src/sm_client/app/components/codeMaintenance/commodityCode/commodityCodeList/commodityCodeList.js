// LINT_TAG 914898AF4DC6ABD03D75927993F1BED91281E6643A776063F901C3669B3B37AE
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

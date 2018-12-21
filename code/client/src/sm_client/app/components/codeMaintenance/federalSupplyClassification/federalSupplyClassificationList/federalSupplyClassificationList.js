// LINT_TAG A1ED7DF4F10A66E3B487D4770207C5B27CE8F93FAE80EF8F47A1C981500280A1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import federalSupplyClassificationListComponent from './federalSupplyClassificationList.component';
import federalSupplyClassificationListService from './federalSupplyClassificationList.svc';

let federalSupplyClassificationList = angular.module('federalSupplyClassificationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.federalsupplyclassification.federalsupplyclassificationlist', {
                url: '/federalsupplyclassificationlist',
                template: '<federalsupplyclassificationlist></federalsupplyclassificationlist>'
            });
    })
.directive('federalsupplyclassificationlist', federalSupplyClassificationListComponent)
.factory('federalSupplyClassificationListService', federalSupplyClassificationListService.factory);

export default federalSupplyClassificationList;

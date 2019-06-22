// LINT_TAG F35276001F44D446EB76B7C4B5AE0B77CCC63EF0BC6D2B9276E5A627967FC283
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import federalSupplyCodeListComponent from './federalSupplyCodeList.component';
import federalSupplyCodeListService from './federalSupplyCodeList.svc';

let federalSupplyCodeList = angular.module('federalSupplyCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.federalsupplycode.federalsupplycodelist', {
                url: '/federalsupplycodelist',
                template: '<federalsupplycodelist></federalsupplycodelist>'
            });
    })
.directive('federalsupplycodelist', federalSupplyCodeListComponent)
.factory('federalSupplyCodeListService', federalSupplyCodeListService.factory);

export default federalSupplyCodeList;

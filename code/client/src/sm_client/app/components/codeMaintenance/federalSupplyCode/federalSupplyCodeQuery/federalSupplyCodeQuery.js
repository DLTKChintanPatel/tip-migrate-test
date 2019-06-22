// LINT_TAG B45B2936FD367CA64DA0D919212C1366499BC4186523A4750CDC1BBD5CF0745D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import federalSupplyCodeQueryComponent from './federalSupplyCodeQuery.component';
import federalSupplyCodeQueryService from './federalSupplyCodeQuery.svc';

let federalSupplyCodeQuery = angular.module('federalSupplyCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.federalsupplycode.federalsupplycodequery', {
                url: '/federalsupplycodequery',
                template: '<federalsupplycodequery></federalsupplycodequery>'
            });
    })
.directive('federalsupplycodequery', federalSupplyCodeQueryComponent)
.factory('federalsupplycodequeryService', federalSupplyCodeQueryService.factory);

export default federalSupplyCodeQuery;

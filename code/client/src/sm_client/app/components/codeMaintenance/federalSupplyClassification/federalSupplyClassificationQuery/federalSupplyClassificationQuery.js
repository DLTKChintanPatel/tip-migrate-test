// LINT_TAG 960617ADBE9516C0CBF231551FDDEBB6877208A8FE33F758FA63B10342A8B820
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import federalSupplyClassificationQueryComponent from './FederalSupplyClassificationQuery.component';
import federalSupplyClassificationQueryService from './federalSupplyClassificationQuery.svc';

let federalSupplyClassificationQuery = angular.module('federalSupplyClassificationQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.federalsupplyclassification.federalsupplyclassificationquery', {
                url: '/federalsupplyclassification',
                template: '<federalsupplyclassificationquery></federalsupplyclassificationquery>'
            });
    })
.directive('federalsupplyclassificationquery', federalSupplyClassificationQueryComponent)
.factory('federalsupplyclassificationService', federalSupplyClassificationQueryService.factory);

export default federalSupplyClassificationQuery;

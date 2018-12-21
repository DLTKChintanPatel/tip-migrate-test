// LINT_TAG B4F8F34F1A70D6165F60FB17762B751BDBA2026FE6B37F202FAEBBB31D390D3A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import federalSupplyClassificationFormViewComponent from './federalSupplyClassificationFormView.component';
import federalSupplyClassificationFormViewService from './federalSupplyClassificationFormView.svc';

let federalSupplyClassificationFormView = angular.module('federalSupplyClassificationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.federalsupplyclassification.federalsupplyclassificationformview', {
                url: '/federalsupplyclassificationformview',
                template: '<federalsupplyclassificationformview></federalsupplyclassificationformview>'
            });
    })
.directive('federalsupplyclassificationformview', federalSupplyClassificationFormViewComponent)
.factory('federalSupplyClassificationFormViewService', federalSupplyClassificationFormViewService.factory);

export default federalSupplyClassificationFormView;

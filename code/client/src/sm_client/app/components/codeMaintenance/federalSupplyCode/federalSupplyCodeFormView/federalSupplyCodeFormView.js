// LINT_TAG B00AA26D177E56B33AFBF5FEB5DC858DDC2DA1728100EE86D90764B801BA3CD9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import federalSupplyCodeFormViewComponent from './federalSupplyCodeFormView.component';
import federalSupplyCodeFormViewService from './federalSupplyCodeFormView.svc';

let federalSupplyCodeFormView = angular.module('federalSupplyCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.federalsupplycode.federalsupplycodeformview', {
                url: '/federalsupplycodeformview',
                template: '<federalsupplycodeformview></federalsupplycodeformview>'
            });
    })
.directive('federalsupplycodeformview', federalSupplyCodeFormViewComponent)
.factory('federalSupplyCodeFormViewService', federalSupplyCodeFormViewService.factory);

export default federalSupplyCodeFormView;

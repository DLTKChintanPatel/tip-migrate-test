// LINT_TAG 84DEC16506DCAFA343DFC7E375DF23050B1ACB7DE5B3CB6CD94F734258963E1F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commodityCodeFormViewComponent from './commodityCodeFormView.component';
import commodityCodeFormViewService from './commodityCodeFormView.svc';

let commodityCodeFormView = angular.module('commodityCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode.commoditycodeformview', {
                url: '/commoditycodeformview',
                template: '<commoditycodeformview></commoditycodeformview>'
            });
    })
.directive('commoditycodeformview', commodityCodeFormViewComponent)
.factory('commodityCodeFormViewService', commodityCodeFormViewService.factory);

export default commodityCodeFormView;

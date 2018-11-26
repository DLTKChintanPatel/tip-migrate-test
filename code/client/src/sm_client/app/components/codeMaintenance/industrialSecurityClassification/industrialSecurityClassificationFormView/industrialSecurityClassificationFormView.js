// LINT_TAG 30247A6F1EC8FCCA3B61EF06A01880EF83789962B9883648CDDD96F1DE2EB7F9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import industrialSecurityClassificationFormViewComponent from './industrialSecurityClassificationFormView.component';
import industrialSecurityClassificationFormViewService from './industrialSecurityClassificationFormView.svc';

let industrialSecurityClassificationFormView = angular.module('industrialSecurityClassificationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationformview', {
                url: '/industrialsecurityclassificationformview',
                template: '<industrialsecurityclassificationformview></industrialsecurityclassificationformview>'
            });
    })
.directive('industrialsecurityclassificationformview', industrialSecurityClassificationFormViewComponent)
.factory('industrialSecurityClassificationFormViewService', industrialSecurityClassificationFormViewService.factory);

export default industrialSecurityClassificationFormView;

// LINT_TAG 1A95964D17B2FF3E1FE254A2D084D8240A4562C2047081295791EB09D4FD6F22
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import processCodeFormViewComponent from './processCodeFormView.component';
import processCodeFormViewService from './processCodeFormView.svc';

let processCodeFormView = angular.module('processCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.processcode.processcodeformview', {
                url: '/processcodeformview',
                template: '<processcodeformview></processcodeformview>'
            });
    })
.directive('processcodeformview', processCodeFormViewComponent)
.factory('processCodeFormViewService', processCodeFormViewService.factory);

export default processCodeFormView;
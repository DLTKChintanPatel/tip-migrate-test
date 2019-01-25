// LINT_TAG DEE2A539DC1D6972B3DFAA847DBDAC2402E625C2541E979BCAB171DF07D3BF00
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
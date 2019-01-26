// LINT_TAG E87A7D17E1659A46BA7BB1A02657A5D28C46F394777F6E73FE1845CCEAB432E8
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
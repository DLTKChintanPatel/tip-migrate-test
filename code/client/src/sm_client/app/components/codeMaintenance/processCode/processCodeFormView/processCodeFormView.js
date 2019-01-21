// LINT_TAG BCEDDAEF20FA0E1FD0854AE6AF98DDF32BC0000577816BE206D5A912A05BD988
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
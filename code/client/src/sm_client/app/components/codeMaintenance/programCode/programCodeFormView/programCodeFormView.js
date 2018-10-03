// LINT_TAG E66E52852AE89D76C72BEF2159A287EDAA90CE5C8D730504FE5EA1B1AA448CDA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import programCodeFormViewComponent from './programCodeFormView.component';
import programCodeFormViewService from './programCodeFormView.svc';

let programCodeFormView = angular.module('programCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodeformview', {
                url: '/programcodeformview',
                template: '<programcodeformview></programcodeformview>'
            });
    })
.directive('programcodeformview', programCodeFormViewComponent)
.factory('programCodeFormViewService', programCodeFormViewService.factory);

export default programCodeFormView;
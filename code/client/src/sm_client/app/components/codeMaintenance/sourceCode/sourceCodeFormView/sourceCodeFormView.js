// LINT_TAG 43B6A6B2F56488736A8AEAFF88B5FD05FC3BF4EA002EA1E2833BA0791071C22C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import sourceCodeFormViewComponent from './sourceCodeFormView.component';
import sourceCodeFormViewService from './sourceCodeFormView.svc';

let sourceCodeFormView = angular.module('sourceCodeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sourcecode.sourcecodeformview', {
                url: '/sourcecodeformview',
                template: '<sourcecodeformview></sourcecodeformview>'
            });
    })
.directive('sourcecodeformview', sourceCodeFormViewComponent)
.factory('sourceCodeFormViewService', sourceCodeFormViewService.factory);

export default sourceCodeFormView;
// LINT_TAG F5826F7543293F8B41B4A0805C5FAF73847687AAA992521F99803F72A266E930
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
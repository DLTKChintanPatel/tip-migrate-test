// LINT_TAG E5D4AE65CBB96E8AEC5D9733A9571A717FBD9ABBF328B1F687295E22D20EB7F3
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
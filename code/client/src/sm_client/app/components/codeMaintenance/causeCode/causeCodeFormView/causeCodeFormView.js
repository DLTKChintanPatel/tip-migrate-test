// LINT_TAG 8D797F2965B09FE895AE14C5DF9856562684AD89FA6235096B2C8CB3E0921A61
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import causeCodeFormViewComponent from './causeCodeFormView.component';
import causeCodeFormViewService from './causeCodeFormView.svc';

let causeCodeFormView = angular.module('causeCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.causecode.causecodeformview', {
                url: '/causecodeformview',
                template: '<causecodeformview></causecodeformview>'
            });
    })
.directive('causecodeformview', causeCodeFormViewComponent)
.factory('causeCodeFormViewService', causeCodeFormViewService.factory);

export default causeCodeFormView;
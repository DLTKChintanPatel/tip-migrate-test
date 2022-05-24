// LINT_TAG CE4F6A47BB4602788108871F47655A6AAAD7A87561CCCEC495AB91E7267842CF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
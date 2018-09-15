// LINT_TAG 3CB6640BCBB2C4C87EBCB8F8E36CE64900813C7FB915A275BF25B5B41668B73F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import defectCodeFormViewComponent from './defectCodeFormView.component';
import defectCodeFormViewService from './defectCodeFormView.svc';

let defectCodeFormView = angular.module('defectCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectcode.defectcodeformview', {
                url: '/defectcodeformview',
                template: '<defectcodeformview></defectcodeformview>'
            });
    })
.directive('defectcodeformview', defectCodeFormViewComponent)
.factory('defectCodeFormViewService', defectCodeFormViewService.factory);

export default defectCodeFormView;
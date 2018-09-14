// LINT_TAG 2A6F52AAE76E013320525D26AAFBC46CCE8D693FFF8FD3E8583F06834CD6F857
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
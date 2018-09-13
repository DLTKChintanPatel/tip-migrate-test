// LINT_TAG C34ED6C30F1339A3BF6F852ADF0E3ABCF3EE6B4656F52AF093E20BABCF89BF8B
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
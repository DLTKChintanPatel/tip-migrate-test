// LINT_TAG EF63E8238F154627BE525FD1C434090B117FE246E68C04E619D5675282C19832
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
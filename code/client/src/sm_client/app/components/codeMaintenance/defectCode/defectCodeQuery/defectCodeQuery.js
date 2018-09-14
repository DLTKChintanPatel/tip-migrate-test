// LINT_TAG AFEDF9C83E711BCABA29CFD970F1E9D35A7FC2E7751EE8EA1BF64B35AF52C172
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import defectCodeQueryComponent from './defectCodeQuery.component';
import defectCodeQueryService from './defectCodeQuery.svc';

let defectCodeQuery = angular.module('defectCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectcode.defectcodequery', {
                url: '/defectcodequery',
                template: '<defectcodequery></defectcodequery>'
            });
    })
.directive('defectcodequery', defectCodeQueryComponent)
.factory('defectCodeQueryService', defectCodeQueryService.factory);

export default defectCodeQuery;
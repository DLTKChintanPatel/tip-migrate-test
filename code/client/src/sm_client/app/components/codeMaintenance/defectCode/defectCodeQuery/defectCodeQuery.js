// LINT_TAG E5D1DA4282FE3728DDE84605B7BC5ED3F036C7E70CFDFBE5FFBD052BF0F9DAF4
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
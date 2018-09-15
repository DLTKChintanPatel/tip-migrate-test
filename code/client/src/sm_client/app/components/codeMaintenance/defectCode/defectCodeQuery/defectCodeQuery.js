// LINT_TAG 70DB3866F31320524DAFFAC59BF778D5CD0C440E59CDC4FC2F25FEAB7D85F784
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
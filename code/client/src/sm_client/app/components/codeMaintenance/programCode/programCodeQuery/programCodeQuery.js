// LINT_TAG EE68548D485E86BCBF26FAD54727F1CEEC0864D517D9823C8DF8E86D74A9A518
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import programCodeQueryComponent from './programCodeQuery.component';
import programCodeQueryService from './programCodeQuery.svc';

let programCodeQuery = angular.module('programCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodequery', {
                url: '/programcodequery',
                template: '<programcodequery></programcodequery>'
            });
    })
.directive('programcodequery', programCodeQueryComponent)
.factory('programCodeQueryService', programCodeQueryService.factory);

export default programCodeQuery;
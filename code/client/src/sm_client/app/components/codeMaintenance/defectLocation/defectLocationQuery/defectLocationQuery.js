// LINT_TAG 7CA89680C4CF19141D89557D952F8B638A19992DE0560D0BE19DAE4C2DB10251
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import defectLocationQueryComponent from './defectLocationQuery.component';
import defectLocationQueryService from './defectLocationQuery.svc';

let defectLocationQuery = angular.module('defectLocationQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectlocation.defectlocationquery', {
                url: '/defectlocationquery',
                template: '<defectlocationquery></defectlocationquery>'
            });
    })
.directive('defectlocationquery', defectLocationQueryComponent)
.factory('defectLocationQueryService', defectLocationQueryService.factory);

export default defectLocationQuery;
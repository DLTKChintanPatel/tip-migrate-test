// LINT_TAG DC32AB2424DA008B7A09DCF625F414F7A857545C6CC02C0AD63AA6E9494D692F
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
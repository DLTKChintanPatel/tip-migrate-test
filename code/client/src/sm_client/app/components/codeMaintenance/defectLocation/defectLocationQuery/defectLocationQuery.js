// LINT_TAG 1F39B576B0CACA17023DD6B7DF44309BD8A0D4D4573DF1306190ADDA5F0629C3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
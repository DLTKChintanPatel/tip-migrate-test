// LINT_TAG 4DF5156F1A8C6681CD53E6966E829DA3CBB86EC08AF1CD9E0209E8335A0C2D73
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
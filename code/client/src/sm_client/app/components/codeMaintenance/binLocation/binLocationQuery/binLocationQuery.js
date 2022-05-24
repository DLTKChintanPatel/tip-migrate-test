// LINT_TAG 6DEB939CF46FD27004CCC1A5984B5D58D98FEF9B311C100EC900A499023E9C91
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import binLocationQueryComponent from './binLocationQuery.component';
import binLocationQueryService from './binLocationQuery.svc';

let binLocationQuery = angular.module('binLocationQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.binlocation.binlocationquery', {
                "url":      '/binlocationquery',
                "template": '<binlocationquery></binlocationquery>'
            });
    })
    .directive('binlocationquery', binLocationQueryComponent)
    .factory('binLocationQueryService', binLocationQueryService.factory);

export default binLocationQuery;
// LINT_TAG ED7FDBAECE90F1D72EBEDA6FC72C70944B60AEDC96282FE0FAEDB8EE6ABF5522
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import exportClassificationQueryComponent from './exportClassificationQuery.component';
import exportClassificationQueryService from './exportClassificationQuery.svc';

let exportClassificationQuery = angular.module('exportClassificationQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.exportclassification.exportclassificationquery', {
                "url":      '/exportclassificationquery',
                "template": '<exportclassificationquery></exportclassificationquery>'
            });
    })
    .directive('exportclassificationquery', exportClassificationQueryComponent)
    .factory('exportClassificationQueryService', exportClassificationQueryService.factory);

export default exportClassificationQuery;
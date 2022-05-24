'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import fracasQueryComponent from './fracasQuery.component';
import fracasQueryService from './fracasQuery.svc';

let fracasQuery = angular.module('fracasQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.fracas.fracasquery', {
                "url":      '/fracasquery',
                "template": '<fracasquery></fracasquery>'
            });
    })
    .directive('fracasquery', fracasQueryComponent)
    .factory('fracasQueryService', fracasQueryService.factory);

export default fracasQuery;
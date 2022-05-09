// LINT_TAG D2048B4C8A06A6902BBDC9E1BBEBD7974167870564571B5112DC890B26F66486
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import changePriorityQueryComponent from './changePriorityQuery.component';
import changePriorityQueryService from './changePriorityQuery.svc';

let changePriorityQuery = angular.module('changePriorityQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.changepriority.changepriorityquery', {
                "url":      '/changepriorityquery',
                "template": '<changepriorityquery></changepriorityquery>'
            });
    })
    .directive('changepriorityquery', changePriorityQueryComponent)
    .factory('changePriorityQueryService', changePriorityQueryService.factory);

export default changePriorityQuery;
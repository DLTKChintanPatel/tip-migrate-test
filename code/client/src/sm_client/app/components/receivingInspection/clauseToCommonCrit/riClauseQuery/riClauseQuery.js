// LINT_TAG CDB660D9ACCDABB2C229A54D60DD0C054B2A17B8D0B228F5BEBC857283E9C0FC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riClauseQueryComponent from './riClauseQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riClauseQueryService from './riClauseQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let riclausetocritclausequery = angular.module('riclausetocritclausequery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclausetocommonrelation.riclausetocritclausequery', {
                "url":      '/riclausetocritclausequery',
                "template": '<riclausetocritclausequery></riclausetocritclausequery>',
                "params":   {
                    "accessType": null
                }
            });
    })
    .directive('riclausetocritclausequery', riClauseQueryComponent)
    .factory('riClauseQueryService', riClauseQueryService.factory);

export default riclausetocritclausequery;

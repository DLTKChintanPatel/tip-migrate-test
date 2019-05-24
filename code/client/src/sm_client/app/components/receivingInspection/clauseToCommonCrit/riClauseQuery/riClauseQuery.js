// LINT_TAG 9DE29770AE48E256BFF3594D1D10903454BFDF1694326F2F5B81B28E957B5041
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

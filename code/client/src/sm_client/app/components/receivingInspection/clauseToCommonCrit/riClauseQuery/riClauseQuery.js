// LINT_TAG 866DDB8A7B1E1B41D7BBBD1C2180B92E7D43AA4A77788C2E42F36DC255F6E03B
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

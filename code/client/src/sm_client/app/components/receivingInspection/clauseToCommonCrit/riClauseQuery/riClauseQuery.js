// LINT_TAG 807C4C5CD338B188D2F21B92B3DBD47EF74B6657DBEBC83B784A1500FA254983
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riClauseQueryComponent from './riClauseQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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

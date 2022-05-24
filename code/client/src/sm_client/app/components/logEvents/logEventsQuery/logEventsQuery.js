// LINT_TAG F6E29AA09E4DB5091DC82A4274CC4B2174571D2B306B0582438443667458FAF2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import logEventsQueryComponent from './logEventsQuery.component';
import logEventsQueryService from './logEventsQuery.svc';

let logEventsQuery = angular.module('logEventsQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventsquery', {
                "url":      '/logeventsquery',
                "template": '<logeventsquery></logeventsquery>'
            });
    })
    .directive('logeventsquery', logEventsQueryComponent)
    .factory('logEventsQueryService', logEventsQueryService.factory);

export default logEventsQuery;
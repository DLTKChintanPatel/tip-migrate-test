// LINT_TAG 33F0D7F2A6EA2EFCCAB58FEA2ADAC304B52CC87C1CA7732996601E590D9D22C0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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
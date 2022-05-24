// LINT_TAG 99C0FE5CD2C01A0B13CB37DA34761138536C2011C6AF3D09C355E45536CDA81C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import logEventsListComponent from './logEventsList.component';
import logEventsListService from './logEventsList.svc';

let logEventsList = angular.module('logEventsList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventslist', {
                "url":      '/logeventslist',
                "template": '<logeventslist></logeventslist>'
            });
    })
    .directive('logeventslist', logEventsListComponent)
    .factory('logEventsListService', logEventsListService.factory);

export default logEventsList;
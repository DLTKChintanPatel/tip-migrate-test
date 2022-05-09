// LINT_TAG 64BA48E34F7B249A5DDD3DAD6204F1B5292C16D50E7195B139E3B98891CC8094
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTypeVoidRevisionReassignmentComponent from './rskTypeVoidRevisionReassignment.component';
import rskTypeVoidRevisionReassignmentService from './rskTypeVoidRevisionReassignment.svc';

let rskTypeVoidRevisionReassignment = angular.module('rskTypeVoidRevisionReassignment', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypevoidrevisionreassignment', {
                url: '/rsktypevoidrevisionreassignment',
                template: '<rsktypevoidrevisionreassignment></rsktypevoidrevisionreassignment>'
            });
    })
    .directive('rsktypevoidrevisionreassignment', rskTypeVoidRevisionReassignmentComponent)
    .factory('rskTypeVoidRevisionReassignmentService', rskTypeVoidRevisionReassignmentService.factory);

export default rskTypeVoidRevisionReassignment;
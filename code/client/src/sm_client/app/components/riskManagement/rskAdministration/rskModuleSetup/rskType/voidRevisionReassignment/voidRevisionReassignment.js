// LINT_TAG 64BA48E34F7B249A5DDD3DAD6204F1B5292C16D50E7195B139E3B98891CC8094
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import voidRevisionReassignmentComponent from './voidRevisionReassignment.component';
import voidRevisionReassignmentService from './voidRevisionReassignment.svc';

let voidRevisionReassignment = angular.module('voidRevisionReassignment', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.voidrevisionreassignment', {
                url: '/voidrevisionreassignment',
                template: '<voidrevisionreassignment></voidrevisionreassignment>'
            });
    })
    .directive('voidrevisionreassignment', voidRevisionReassignmentComponent)
    .factory('voidRevisionReassignmentService', voidRevisionReassignmentService.factory);

export default voidRevisionReassignment;
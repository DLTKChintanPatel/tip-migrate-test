// LINT_TAG 7630D0EF6A7FA6C22880627A4D3DE60E1A17F9C38DABAE98CC4E05DAC1BACAE9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import voidRevisionReassignmentComponent from './voidRevisionReassignment.component';
import voidRevisionReassignmentService from './voidRevisionReassignment.svc';

let voidRevisionReassignment = angular.module('voidRevisionReassignment', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.voidrevisionreassignment', {
                url: '/voidrevisionreassignment',
                template: '<voidrevisionreassignment></voidrevisionreassignment>'
            });
    })
    .directive('voidrevisionreassignment', voidRevisionReassignmentComponent)
    .factory('voidRevisionReassignmentService', voidRevisionReassignmentService.factory);

export default voidRevisionReassignment;
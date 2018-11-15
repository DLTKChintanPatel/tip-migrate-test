// LINT_TAG C0CDADF281640964A0E424B7AFAE1A04095E4BC39844A2C5831F705BE0232EE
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
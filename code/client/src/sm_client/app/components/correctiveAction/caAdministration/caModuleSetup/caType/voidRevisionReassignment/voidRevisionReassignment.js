// LINT_TAG 2216DFA6AC53683D5DAE1374DAB4877F97C9016E34DFD9800B338695988079A1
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
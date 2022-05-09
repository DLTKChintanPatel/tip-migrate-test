// LINT_TAG AA7D0CC51615D7020DDD2D860C8196E5EFCD24C7C5681165F82FADD1FD741F52
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chVoidRevisionReassignmentComponent from './chVoidRevisionReassignment.component';
import chVoidRevisionReassignmentService from './chVoidRevisionReassignment.svc';

let chVoidRevisionReassignment = angular.module('chVoidRevisionReassignment', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chvoidrevisionreassignment', {
                url: '/chvoidrevisionreassignment',
                template: '<chvoidrevisionreassignment></chvoidrevisionreassignment>'
            });
    })
    .directive('chvoidrevisionreassignment', chVoidRevisionReassignmentComponent)
    .factory('chVoidRevisionReassignmentService', chVoidRevisionReassignmentService.factory);

export default chVoidRevisionReassignment;
// LINT_TAG D02530E4FB87F7AA09A6E742FEAEB11AEA707646A6BBFBEB2D9C89F4B9BA706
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
// LINT_TAG 698E863609ABDFA5D3523F0ABDD5936D8CDDF7EEEDB2B067BE770DDDCAE856A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmVoidRevisionReassignmentComponent from './cmVoidRevisionReassignment.component';
import cmVoidRevisionReassignmentService from './cmVoidRevisionReassignment.svc';

let cmVoidRevisionReassignment = angular.module('cmVoidRevisionReassignment', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmtype.cmvoidrevisionreassignment', {
                "url":      '/cmvoidrevisionreassignment',
                "template": '<cmvoidrevisionreassignment></cmvoidrevisionreassignment>'
            });
    })
    .directive('cmvoidrevisionreassignment', cmVoidRevisionReassignmentComponent)
    .factory('cmVoidRevReasService', cmVoidRevisionReassignmentService.factory);

export default cmVoidRevisionReassignment;

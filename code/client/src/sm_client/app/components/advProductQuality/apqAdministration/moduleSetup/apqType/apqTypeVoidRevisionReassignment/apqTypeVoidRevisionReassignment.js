// LINT_TAG 930F38706987E54FBD6C2E4B4C01796795B8B9AE2E1BE156EB0F0EF19253196
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import apqTypeVoidRevisionReassignmentComponent from './apqTypeVoidRevisionReassignment.component';
import apqTypeVoidRevisionReassignmentService from './apqTypeVoidRevisionReassignment.svc';

let apqTypeVoidRevisionReassignment = angular.module('apqTypeVoidRevisionReassignment', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtypevoidrevisionreassignment', {
                "url":      '/apqTypeVoidrevisionreassignment',
                "template": '<apqtypevoidrevisionreassignment></apqtypevoidrevisionreassignment>'
            });
    })
    .directive('apqtypevoidrevisionreassignment', apqTypeVoidRevisionReassignmentComponent)
    .factory('apqTypeVoidRevisionReassignmentService', apqTypeVoidRevisionReassignmentService.factory);

export default apqTypeVoidRevisionReassignment;
// LINT_TAG 72CC8237DE998DA19B774534F128CD529565779F369445B363F042E49440935C
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeVoidRevisionReassignmentComponent from './fmeTypeVoidRevisionReassignment.component';
import fmeTypeVoidRevisionReassignmentService from './fmeTypeVoidRevisionReassignment.svc';

let fmeTypeVoidRevisionReassignment = angular.module('fmeTypeVoidRevisionReassignment', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypevoidrevisionreassignment', {
                "url":      '/fmeTypeVoidrevisionreassignment',
                "template": '<fmetypevoidrevisionreassignment></fmetypevoidrevisionreassignment>'
            });
    })
    .directive('fmetypevoidrevisionreassignment', fmeTypeVoidRevisionReassignmentComponent)
    .factory('fmeTypeVoidRevisionReassignmentService', fmeTypeVoidRevisionReassignmentService.factory);

export default fmeTypeVoidRevisionReassignment;
// LINT_TAG 290DDCFE44B7F20164B3F4F4D646C2D70634286F5120CF642EE20FB0B9FD9134
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as dx from 'devextreme/dist/js/dx.all';
import woPriorityService from './woPriority.svc';
import woPriorityComponent from './woPriority.component';

let woPriority = angular.module('woPriority', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider
        .state('app.masterdata.mdworkorder.wopriority', {
            "url":      '/wopriority',
            "template": '<wopriority></wopriority>'
        });
})
    .directive('wopriority', woPriorityComponent)
    .factory('woPriorityService', woPriorityService.factory);

export default woPriority;

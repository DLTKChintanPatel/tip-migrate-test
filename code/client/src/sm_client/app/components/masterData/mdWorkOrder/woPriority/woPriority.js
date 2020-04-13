// LINT_TAG B146698D543B8574B13B796B0C87E2EC0C7F989EF58EEFF756BFA1968DCE417
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as dx from 'DevExpress';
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

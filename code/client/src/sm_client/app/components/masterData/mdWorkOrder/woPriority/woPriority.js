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
            url: '/wopriority',
            template: '<wopriority></wopriority>'
        });
})
    .directive('wopriority', woPriorityComponent)
    .factory('woPriorityService', woPriorityService.factory);

export default woPriority;

// LINT_TAG D59C708D330CC5EC1C543D9C42C04B79B321A2AF4976E973BDFECB09D72B80F
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import sfeWorkOrderPriorityListComponent from './sfeWorkOrderPriorityList.component';
import sfeWorkOrderPriorityListService from './sfeWorkOrderPriorityList.svc';

let sfeWorkOrderPriorityList = angular.module('sfeWorkOrderPriorityList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sfeworkorderpriority.sfeworkorderprioritylist', {
                "url":      '/sfeworkorderprioritylist',
                "template": '<sfeworkorderprioritylist></sfeworkorderprioritylist>'
            });
    })
    .directive('sfeworkorderprioritylist', sfeWorkOrderPriorityListComponent)
    .factory('sfeWorkOrderPriorityListService', sfeWorkOrderPriorityListService.factory);

export default sfeWorkOrderPriorityList;
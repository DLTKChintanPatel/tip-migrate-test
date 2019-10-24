// LINT_TAG F443567E636E38ADAA703E5C714165005EDB24181D7C2F8848525381A7852278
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
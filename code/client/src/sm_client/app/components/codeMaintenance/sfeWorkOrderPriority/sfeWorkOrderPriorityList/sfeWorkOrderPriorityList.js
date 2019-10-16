// LINT_TAG 8FDE223983DFF17F3F80DAD7E02CFD685BE7AD3806B09E29B39CCBDBDDC9257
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
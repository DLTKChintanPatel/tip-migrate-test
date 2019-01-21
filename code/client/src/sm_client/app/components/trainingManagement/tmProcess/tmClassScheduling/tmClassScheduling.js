// LINT_TAG BE51FB2F6FD913EAB144FB9018D3806584C893EB467FF6E1FE4D0185BDFFCB04
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmClassSchedulingComponent from './tmClassScheduling.component';
import 'angular-sanitize';
import tmClassSchedulingService from './tmClassScheduling.svc';
import classSchedulingQuery from './classSchedulingQuery/classSchedulingQuery';
import classSchedulingList from './classSchedulingList/classSchedulingList';
import tmClass from './tmClass/tmClass';
import tmScheduling from './tmScheduling/tmScheduling';
import tmClassSchedulingDomain from './tmClassScheduling.domain';

import 'angular-ui-sortable';

let tmClassScheduling = angular.module('app.tmclassscheduling', [
    'ui.router',
    'ui.bootstrap',
    classSchedulingQuery.name,
    classSchedulingList.name,
    tmClass.name,
    tmScheduling.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmclassscheduling', {
                abstract: true,
                url: '/tmclassscheduling',
                // params: {
                //     accessType: null,
                // },
                template: '<tmclassscheduling></tmclassscheduling>'
            });
    })
.directive('tmclassscheduling', tmClassSchedulingComponent)
.factory('tmclassschedulingdomain', tmClassSchedulingDomain.factory)
.factory('tmclassschedulingservice', tmClassSchedulingService.factory)
export default tmClassScheduling;

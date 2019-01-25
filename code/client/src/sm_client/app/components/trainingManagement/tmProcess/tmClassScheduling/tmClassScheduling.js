// LINT_TAG 3F541CEF5830D6CF8D1103EFA986653F9B8861486B05A54EC062829DA7B6983B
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

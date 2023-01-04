'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditSchedulingComponent from './auditScheduling.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
// import auditSchedulingQuery from './auditSchedulingQuery/auditSchedulingQuery';
import auditSchedulingList from './auditSchedulingList/auditSchedulingList';
import auditSchedulingDomain from './auditScheduling.domain';
import 'angular-ui-sortable';

let auditScheduling = angular.module('app.auditscheduling', [
    'ui.router',
    'ui.bootstrap',
    // 'auditSchedulingQuery',
    'auditSchedulingList',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditscheduling', {
                abstract: true,
                url: '/auditscheduling',
                template: '<auditscheduling></auditscheduling>'
            });
    })
.directive('auditscheduling', auditSchedulingComponent)
// .factory('auditSchedulingService', auditSchedulingService.factory)
.factory('auditschedulingdomain', auditSchedulingDomain.factory);
export default auditScheduling;

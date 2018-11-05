// LINT_TAG FF2F68612598CB8E0E4A407C913447C15D8DBB4EC2161F1B85A241EF5FAA7E42
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import receivingInspectionComponent from './receivingInspection.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import receivingInspectionList from './receivingInspectionList/receivingInspectionList';
import receivingInspectionIdentification from './receivingInspectionIdentification/receivingInspectionIdentification';
import receivingInspectionCriteria from './receivingInspectionCriteria/receivingInspectionCriteria';
import RITraceableResult from './receivingInspectionResult/traceableResult/traceableResult';
import RINonTraceableResult from './receivingInspectionResult/nonTraceableResult/nonTraceableResult';
import receivingInspectionService from './receivingInspection.svc';
import receivingInspectionDomain from './receivingInspection.domain';

import 'angular-ui-sortable';
let receivingInspection = angular.module('app.receivinginspection', [
    'ui.router',
    'ui.bootstrap',
    receivingInspectionList.name,
    receivingInspectionIdentification.name,
    receivingInspectionCriteria.name,
    RINonTraceableResult.name,
    RITraceableResult.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection', {
                abstract: true,
                url: '/receivinginspection',
                template: '<receivinginspection></receivinginspection>'
            });
    })
.directive('receivinginspection', receivingInspectionComponent)
.factory('receivingInspectionDomain', receivingInspectionDomain.factory)
.factory('receivingInspectionService', receivingInspectionService.factory)
export default receivingInspection;
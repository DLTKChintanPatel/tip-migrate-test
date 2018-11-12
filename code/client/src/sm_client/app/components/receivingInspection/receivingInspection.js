// LINT_TAG 95CFEF4B010E3A4BA6955EFFDCFA3DEE7857E61E932E4F2AA7A81D08E2E8029B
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
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import RIInitiation from './receivingInspectionModals/RIInitiation/RIInitiation.js';
import RISerialNumber from './receivingInspectionModals/RISerialNumber/RISerialNumber';

import 'angular-ui-sortable';
let receivingInspection = angular.module('app.receivinginspection', [
    'ui.router',
    'ui.bootstrap',
    receivingInspectionList.name,
    receivingInspectionIdentification.name,
    receivingInspectionCriteria.name,
    RINonTraceableResult.name,
    RITraceableResult.name,
    messageDialogBox.name,
    RIInitiation.name,
    RISerialNumber.name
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
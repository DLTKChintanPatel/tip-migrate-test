// LINT_TAG 49D75FC70735E1B3330F0425455070799E2A9F0A83C26937AD963A9F68B85BE2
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
import receivingInspectionService from './receivingInspection.svc';
import receivingInspectionDomain from './receivingInspection.domain';

import 'angular-ui-sortable';
let receivingInspection = angular.module('app.receivinginspection', [
    'ui.router',
    'ui.bootstrap',
    receivingInspectionList.name,
    receivingInspectionIdentification.name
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
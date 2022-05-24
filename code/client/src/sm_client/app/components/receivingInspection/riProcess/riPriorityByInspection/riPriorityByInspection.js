// LINT_TAG 9D290C8D59E52CB5F7BF7F7DE8693FFE5E90ED5FC3E3A39B6A7CF2E2A9D15333
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPriorityByInspectionComponent from './riPriorityByInspection.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPriorityByInspectionService from './riPriorityByInspection.svc';
import riPriorityByInspectionQuery from './riPriorityByInspectionQuery/riPriorityByInspectionQuery';
import riPriorityByInspectionList from './riPriorityByInspectionList/riPriorityByInspectionList';
import riPriorityByInspectionDetail from './riPriorityByInspectionDetail/riPriorityByInspectionDetail';
/// import auditResult from './auditResult/auditResult';
import riPriorityByInspectionDomain from './riPriorityByInspection.domain';

import 'angular-ui-sortable';

let riPriorityByInspection = angular.module('app.riprioritybyinspection', [
    'ui.router',
    'ui.bootstrap',
    riPriorityByInspectionQuery.name,
    riPriorityByInspectionList.name,
    riPriorityByInspectionDetail.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyinspection', {
                abstract: true,
                url: '/riprioritybyinspection',
                template: '<riprioritybyinspection></riprioritybyinspection>'
            });
    })
.directive('riprioritybyinspection', riPriorityByInspectionComponent)
.factory('riprioritybyinspectiondomain', riPriorityByInspectionDomain.factory)
.factory('riprioritybyinspectionservice', riPriorityByInspectionService.factory);
export default riPriorityByInspection;

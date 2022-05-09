// LINT_TAG A9E41EDF89102CC65DEE8F3792FDC64715F1F31285CFA21202D4E54611A9C6DB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riMaintainLocByInspectionComponent from './riMaintainLocByInspection.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riMaintainLocByInspectionService from './riMaintainLocByInspection.svc';
import riMaintainLocByInspectionQuery from './riMaintainLocByInspectionQuery/riMaintainLocByInspectionQuery';
import riMaintainLocByInspectionList from './riMaintainLocByInspectionList/riMaintainLocByInspectionList';
import riMaintainLocByInspectionDetail from './riMaintainLocByInspectionDetail/riMaintainLocByInspectionDetail';
/// import auditResult from './auditResult/auditResult';
import riMaintainLocByInspectionDomain from './riMaintainLocByInspection.domain';

import 'angular-ui-sortable';

let riMaintainLocByInspection = angular.module('app.rimaintainlocbyinspection', [
    'ui.router',
    'ui.bootstrap',
    riMaintainLocByInspectionQuery.name,
    riMaintainLocByInspectionList.name,
    riMaintainLocByInspectionDetail.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintainlocbyinspection', {
                abstract: true,
                url: '/rimaintainlocbyinspection',
                template: '<rimaintainlocbyinspection></rimaintainlocbyinspection>'
            });
    })
.directive('rimaintainlocbyinspection', riMaintainLocByInspectionComponent)
.factory('rimaintainlocbyinspectiondomain', riMaintainLocByInspectionDomain.factory)
.factory('rimaintainlocbyinspectionservice', riMaintainLocByInspectionService.factory);
export default riMaintainLocByInspection;

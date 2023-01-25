// LINT_TAG 411800E99CA1A0989C98C32DE27A415B84BF33957B231B7609B2086E15714856
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditProcessComponent from './auditProcess.component';
import auditProcessService from './auditProcess.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import auditList from './auditList/auditList';
import auditTypeList from './auditTypeList/auditTypeList';
import auditIdentification from './auditIdentification/auditIdentification';
import auditResult from './auditResult/auditResult';
import offlineAudit from './offlineAudit/offlineAudit';
import auditSchedulingQuery from './auditSchedulingQuery/auditSchedulingQuery';
// // import tcDetailConfiguration from './tcDetailConfiguration/tcDetailConfiguration';
// import auditResult from './auditResult/auditResult';
import auditProcessDomain from './auditProcess.domain';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
// import amType from '../auditAdministration/amType/amType';
// import { amTypeListState } from '../auditAdministration/amTypeAngular/amTypeList/amTypeList.state';
import 'angular-ui-sortable';
import queryBuilder from './../common/queryBuilder/queryBuilder';
import emailReport from './../common/emailReport/emailReport';

let auditProcess = angular.module('app.auditprocess', [
    'ui.router',
    'ui.bootstrap',
    auditList.name,
    auditTypeList.name,
    auditIdentification.name,
    auditResult.name,
    offlineAudit.name,
    auditSchedulingQuery.name,
    'infodrilldownform',
    // amTypeListState.name,
    queryBuilder.name,
    emailReport.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess', {
                "abstract": true,
                "url":      '/auditprocess',
                "template": '<auditprocess></auditprocess>'
            });
    })
    .directive('auditprocess', auditProcessComponent)
    .factory('auditprocessdomain', auditProcessDomain.factory)
    .factory('auditprocessservice', auditProcessService.factory);
export default auditProcess;

// LINT_TAG CCA68A2A7A1E22245A30CA13C4578959D8C816CBDFE893D90F5E7ADAD9F1F766
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditProcessComponent from './auditProcess.component';
import auditProcessService from './auditProcess.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
import amType from '../auditAdministration/amType/amType'
import 'angular-ui-sortable';

let auditProcess = angular.module('app.auditprocess', [
    'ui.router',
    'ui.bootstrap',
    auditList.name,
    auditTypeList.name,
    auditIdentification.name,
    auditResult.name,
    offlineAudit.name,
    'auditSchedulingQuery',
    'infodrilldownform',
    amType.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess', {
                abstract: true,
                url: '/auditprocess',
                template: '<auditprocess></auditprocess>'
            });
    })
.directive('auditprocess', auditProcessComponent)
.factory('auditprocessdomain', auditProcessDomain.factory)
.factory('auditprocessservice', auditProcessService.factory);
export default auditProcess;

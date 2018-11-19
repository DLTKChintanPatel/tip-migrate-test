// LINT_TAG C43A9E2EAC1D6A755FA17360D8F1B647082C1C6EAFF415B37CB7F35FB251E15D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import correctiveActionComponent from './correctiveAction.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import correctiveActionService from './correctiveAction.svc';
import caList from './caList/caList';
import caIdentification from './caIdentification/caIdentification';
import caCauseCorrectiveAction from './caCauseCorrectiveAction/caCauseCorrectiveAction';
import caClosure from './caClosure/caClosure';
import caDiscrepancy from './caDiscrepancy/caDiscrepancy';
import caApprovals from './caApprovals/caApprovals';
import caFollowUp from './caFollowUp/caFollowUp';
import caTaskPlan from './caTaskPlan/caTaskPlan';
import caTypeList from './caTypeList/caTypeList';
import caActionHistory from './caActionHistory/caActionHistory';
/// import auditResult from './auditResult/auditResult';
import correctiveActionDomain from './correctiveAction.domain';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import caType from './caAdministration/caModuleSetup/caType/caType';
import caReports from './caAdministration/caReports/caReports';
import caLetter from './caAdministration/caModuleSetup/caLetter/caLetter';
import caProcessReportType from './caAdministration/caModuleSetup/caProcessReportType/caProcessReportType';
import 'angular-ui-sortable';

let correctiveAction = angular.module('app.correctiveaction', [
    'ui.router',
    'ui.bootstrap',
     caList.name,
     caIdentification.name,
     caCauseCorrectiveAction.name,
     caClosure.name,
     caDiscrepancy.name,
     caApprovals.name,
     caFollowUp.name,
     caTaskPlan.name,
     caTypeList.name,
     caActionHistory.name,
     'infodrilldownform',
     caType.name,
     caReports.name,
     caLetter.name,
     caProcessReportType.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction', {
                abstract: true,
                url: '/correctiveaction',
                template: '<correctiveaction></correctiveaction>'
            });
    })
.directive('correctiveaction', correctiveActionComponent)
.factory('correctiveactiondomain', correctiveActionDomain.factory)
.factory('correctiveactionservice', correctiveActionService.factory);
export default correctiveAction;
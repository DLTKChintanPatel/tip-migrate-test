// LINT_TAG 1949579F7EB3DBEB3E1212FC5CD6144AE3BFE371C86FDA6443BAD49E395B9D98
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
     caType.name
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
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import correctiveActionComponent from './correctiveAction.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
/// import auditProcessService from './auditProcess.svc';
import caList from './caList/caList';
import caIdentification from './caIdentification/caIdentification';
import caCauseCorrectiveAction from './caCauseCorrectiveAction/caCauseCorrectiveAction';
import caClosure from './caClosure/caClosure';
import caDiscrepancy from './caDiscrepancy/caDiscrepancy';
import caApprovals from './caApprovals/caApprovals';
import caFollowUp from './caFollowUp/caFollowUp';
import caTaskPlan from './caTaskPlan/caTaskPlan';
import caTypeList from './caTypeList/caTypeList';
/// import auditResult from './auditResult/auditResult';
import correctiveActionDomain from './correctiveAction.domain';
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
     caTypeList.name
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
// .factory('auditProcessService', auditProcessService.factory)
.factory('correctiveactiondomain', correctiveActionDomain.factory);
export default correctiveAction;
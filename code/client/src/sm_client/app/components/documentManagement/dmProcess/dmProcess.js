// LINT_TAG 3AF4F2B9631E9494C20065A6692C53C8F0D52DF44B67A1660EE6298CDD8F2857
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import dmProcessComponent from './dmProcess.component';
import dmProcessService from './dmProcess.svc';
import dmProcessDomain from './dmProcess.domain';
import dmList from './dmList/dmList';
import dmApprovals from './dmApprovals/dmApprovals';
import dmRelease from './dmRelease/dmRelease';
import dmReleasedDocument from './dmReleasedDocument/dmReleasedDocument';
import dmActionHistory from './dmActionHistory/dmActionHistory';
import dmEvaluation from './dmEvaluation/dmEvaluation';
import dmAssociatedChildDocument from './dmEvaluation/dmAssociatedChildDocument/dmAssociatedChildDocument';
import dmAssociatedCustomers from './dmEvaluation/dmAssociatedCustomers/dmAssociatedCustomers';
import dmAssociatedPartNumbers from './dmEvaluation/dmAssociatedPartNumbers/dmAssociatedPartNumbers';
import dmAssociatedSuppliers from './dmEvaluation/dmAssociatedSuppliers/dmAssociatedSuppliers';
import dmParentDocument from './dmEvaluation/dmParentDocument/dmParentDocument';
import dmSecondaryDocument from './dmEvaluation/dmSecondaryDocument/dmSecondaryDocument';
import dmTaskPlan from './dmTaskPlan/dmTaskPlan';

import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import AuditFindForm from '../../common/auditFindForm/auditFindForm';
import ReceiverFindForm from '../../common/receiverFindForm/receiverFindForm';
import PoNumberFindForm from '../../common/poNumberFindForm/poNumberFindForm';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';

let dmProcess = angular.module('dmProcess', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    'grid',
    'infodrilldownform',
    'loginidfindform',
    dmList.name,
    dmApprovals.name,
    dmRelease.name,
    dmReleasedDocument.name,
    dmActionHistory.name,
    dmEvaluation.name,
    dmAssociatedChildDocument.name,
    dmAssociatedCustomers.name,
    dmAssociatedPartNumbers.name,
    dmAssociatedSuppliers.name,
    dmParentDocument.name,
    dmSecondaryDocument.name,
    dmTaskPlan.name,
    AuditFindForm.name,
    ReceiverFindForm.name,
    PoNumberFindForm.name,
    LocationFindForm.name,
    ReassigneeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess', {
                "url":      '/dmprocess',
                "template": '<dmprocess></dmprocess>'
            });
    })
    .directive('dmprocess', dmProcessComponent)
    .factory( 'dmprocessdomain', dmProcessDomain.factory )
    .factory('dmProcessService', dmProcessService.factory);

export default dmProcess;
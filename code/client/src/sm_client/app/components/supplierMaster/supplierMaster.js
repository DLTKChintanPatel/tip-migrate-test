// LINT_TAG D87593CA1951A37B0FD3867FA2B2829FA76C2B4125DE16CC9000B94F0F9D1794
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
// import auditProcessService from './auditProcess.svc';
import supplierMasterComponent from './supplierMaster.component';
import supplierQuery from './supplierQuery/supplierQuery';
import supplierMasterDomain from './supplierMaster.domain';
//import smList from './smList/smList';
import smGeneral from './smGeneral/smGeneral';
import smAddress from './smAddress/smAddress';
import smCurrentRating from './smCurrentRating/smCurrentRating';
import smRatingHistory from './smRatingHistory/smRatingHistory';
import smPartCertification from './smPartCertification/smPartCertification';
import smPartStatus from './smPartStatus/smPartStatus';
import smCommodity from './smCommodity/smCommodity';
import smAssociatedDocuments from './smAssociatedDocuments/smAssociatedDocuments';
import smAssociatedSubtiers from './smAssociatedSubtiers/smAssociatedSubtiers';
import smSurveyResults from './smSurveyResults/smSurveyResults';
import smProcessCapability from './smProcessCapability/smProcessCapability';
import smStatusUpdate from './smStatusUpdate/smStatusUpdate';
import smSupplierRecovery from './smSupplierRecovery/smSupplierRecovery';
import smReportSetup from './smReportSetup/smReportSetup';
import smQualitativeAnalysis from './smQualitativeAnalysis/smQualitativeAnalysis';
//import smCauseCorrectiveAction from './smCauseCorrectiveAction/smCauseCorrectiveAction';
//import smClosure from './smClosure/smClosure';
//import smDiscrepancy from './smDiscrepancy/smDiscrepancy';
//import smFollowUp from './smFollowUp/smFollowUp';
//import smTaskPlan from './smTaskPlan/smTaskPlan';
/// // import tcDetailConfiguration from './tcDetailConfiguration/tcDetailConfiguration';
/// import auditResult from './auditResult/auditResult';
//import SupplierMasterDomain from './supplierMaster.domain';
import 'angular-ui-sortable';
import dataSegmentFindForm from '../common/dataSegmentFindForm/dataSegmentFindForm';

let supplierMaster = angular.module('app.suppliermaster', [
    'ui.router',
    'ui.bootstrap',
    supplierQuery.name,
    smGeneral.name,
    smAddress.name,
    smCurrentRating.name,
    smRatingHistory.name,
    smPartCertification.name,
    smPartStatus.name,
    smCommodity.name,
    smAssociatedDocuments.name,
    smAssociatedSubtiers.name,
    smSurveyResults.name,
    smProcessCapability.name,
    smStatusUpdate.name,
    smSupplierRecovery.name,
    smReportSetup.name,
    smQualitativeAnalysis.name,
    dataSegmentFindForm.name
//     smClosure.name,
//     smDiscrepancy.name,
//     smFollowUp.name,
//     smTaskPlan.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster', {
                "abstract": true,
                "url":      '/suppliermaster',
                "template": '<suppliermaster></suppliermaster>'
            });
    })
    .directive('suppliermaster', supplierMasterComponent)
    .factory('suppliermasterdomain', supplierMasterDomain.factory);
export default supplierMaster;
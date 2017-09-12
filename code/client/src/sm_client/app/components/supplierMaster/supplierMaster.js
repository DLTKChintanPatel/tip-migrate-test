'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
// import auditProcessService from './auditProcess.svc';
import supplierQuery from './supplierQuery/supplierQuery';
<<<<<<< HEAD
=======

import supplierMasterComponent from './supplierMaster.component';
>>>>>>> 2884545b2b395bb5c3bf7e4882c33bed0f4a0501
import supplierMasterDomain from './supplierMaster.domain';
import smList from './smList/smList';
import smGeneral from './smGeneral/smGeneral';
import smAddress from './smAddress/smAddress';
import smCurrentRating from './smCurrentRating/smCurrentRating';
import smRatingHistory from './smRatingHistory/smRatingHistory';
import smPNCerts from './smPNCerts/smPNCerts';
import smPartStatus from './smPartStatus/smPartStatus';
import smCommodity from './smCommodity/smCommodity';
import smAssociatedDocuments from './smAssociatedDocuments/smAssociatedDocuments';
import smAssociatedSubtiers from './smAssociatedSubtiers/smAssociatedSubtiers';
import smSurveyResults from './smSurveyResults/smSurveyResults';
import smProcess from './smProcess/smProcess';
import smStatusUpdate from './smStatusUpdate/smStatusUpdate';
import smSupplierRecovery from './smSupplierRecovery/smSupplierRecovery';
// import supplierMasterComponent from './supplierMaster.component';
//import smCauseCorrectiveAction from './smCauseCorrectiveAction/smCauseCorrectiveAction';
//import smClosure from './smClosure/smClosure';
//import smDiscrepancy from './smDiscrepancy/smDiscrepancy';
//import smFollowUp from './smFollowUp/smFollowUp';
//import smTaskPlan from './smTaskPlan/smTaskPlan';
/// // import tcDetailConfiguration from './tcDetailConfiguration/tcDetailConfiguration';
/// import auditResult from './auditResult/auditResult';
<<<<<<< HEAD
//import SupplierMasterDomain from './supplierMaster.domain';
=======
// import supplierMasterDomain from './supplierMaster.domain';
>>>>>>> 2884545b2b395bb5c3bf7e4882c33bed0f4a0501
import 'angular-ui-sortable';

let supplierMaster = angular.module('app.suppliermaster', [
    'ui.router',
    'ui.bootstrap',
   supplierQuery.name,
    smList.name,
    smGeneral.name,
    smAddress.name,
    smCurrentRating.name,
    smRatingHistory.name,
    smPNCerts.name,
    smPartStatus.name,
    smCommodity.name,
    smAssociatedDocuments.name,
    smAssociatedSubtiers.name,
    smSurveyResults.name,
    smProcess.name,
    smStatusUpdate.name,
    smSupplierRecovery.name
//     smClosure.name,
//     smDiscrepancy.name,
//     smFollowUp.name,
//     smTaskPlan.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster', {
                abstract: true,
                url: '/suppliermaster',
                template: '<suppliermaster></suppliermaster>'
            });
    })
.directive('suppliermaster', supplierMasterComponent)
// .factory('auditProcessService', auditProcessService.factory)
.factory('suppliermasterdomain', supplierMasterDomain.factory);
export default supplierMaster;
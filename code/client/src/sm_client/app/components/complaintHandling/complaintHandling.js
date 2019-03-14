// LINT_TAG C79D155A92155C4431342EB8C1F2780BD7652919CA7653511F267E02800F3D60
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chList from './chList/chList';
import chIdentification from './chIdentification/chIdentification';
import chCauseCorrectiveAction from './chCauseCorrectiveAction/chCauseCorrectiveAction';
import chClosure from './chClosure/chClosure';
import chApprovals from './chApprovals/chApprovals';
import chProductComplaint from './chProductComplaint/chProductComplaint';
import chEvaluation from './chEvaluation/chEvaluation';
// import ncTaskPlan from './ncTaskPlan/ncTaskPlan';
// import ncDisposition from './ncDisposition/ncDisposition';
// import ncTypeList from './ncTypeList/ncTypeList';
import chActionHistory from './chActionHistory/chActionHistory';
import chPersonOrApprovalGroup from './chPersonOrApprovalGroup/chPersonOrApprovalGroup';
import complaintHandlingDomain from './complaintHandling.domain';
import complaintHandlingService from './complaintHandling.svc';
import 'angular-ui-sortable';
import template from './complaintHandling.html!text';
import controller from './complaintHandlingState.controller';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import LoginIdFindForm from '../common/loginIdFindForm/loginIdFindForm';
import '../common/reassigneeFindForm/reassigneeFindForm';
import chType from './chAdministration/chModuleSetup/chType/chType';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import LinkedCaCreationPrompt from '../common/linkedCaCreationPrompt/linkedCaCreationPrompt';

let complaintHandlingComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let complaintHandling = angular.module( 'app.complainthandling', [
    'ui.router',
    'ui.bootstrap',
    chList.name,
    chIdentification.name,
    chProductComplaint.name,
    chEvaluation.name,
    chCauseCorrectiveAction.name,
    chApprovals.name,
    // ncTaskPlan.name,
    // ncDisposition.name,
    chClosure.name,
    chActionHistory.name,
    chPersonOrApprovalGroup.name,
    'reassigneefindform',
    'infodrilldownform',
    'loginidfindform',
    'attachmentBar',
    'linkedcacreationprompt',
    chType.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.complainthandling', {
                "abstract": true,
                "url":      '/complainthandling',
                "template": '<complainthandling></complainthandling>'
            } );
    } )
    .directive( 'complainthandling', complaintHandlingComponent )
    .factory( 'complainthandlingdomain', complaintHandlingDomain.factory )
    .factory( 'complainthandlingservice', complaintHandlingService.factory );
export default complaintHandling;
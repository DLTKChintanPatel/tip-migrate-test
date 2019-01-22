// LINT_TAG 36895EEDCE915663B6F5298C7E025744D88816D9C51FADB11068EFDB1C1BD35F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chList from './chList/chList';
import chIdentification from './chIdentification/chIdentification';
// import ncCauseCorrectiveAction from './ncCauseCorrectiveAction/ncCauseCorrectiveAction';
// import ncClosure from './ncClosure/ncClosure';
// import ncApprovals from './ncApprovals/ncApprovals';
import chProductComplaint from './chProductComplaint/chProductComplaint';
// import ncTaskPlan from './ncTaskPlan/ncTaskPlan';
// import ncDisposition from './ncDisposition/ncDisposition';
// import ncTypeList from './ncTypeList/ncTypeList';
// import ncActionHistory from './ncActionHistory/ncActionHistory';
import chPersonOrApprovalGroup from './chPersonOrApprovalGroup/chPersonOrApprovalGroup';
import complaintHandlingDomain from './complaintHandling.domain';
import complaintHandlingService from './complaintHandling.svc';
import 'angular-ui-sortable';
import template from './complaintHandling.html!text';
import controller from './complaintHandlingState.controller';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import LoginIdFindForm from '../common/loginIdFindForm/loginIdFindForm';
import '../common/reassigneeFindForm/reassigneeFindForm';
import messageDialogBox from '../messageDialogBox/messageDialogBox';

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
    // ncCauseCorrectiveAction.name,
    // ncApprovals.name,
    // ncTaskPlan.name,
    // ncDisposition.name,
    // ncClosure.name,
    // ncActionHistory.name,
    chPersonOrApprovalGroup.name,
    'reassigneefindform',
    'infodrilldownform',
    'loginidfindform',
    'attachmentBar',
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
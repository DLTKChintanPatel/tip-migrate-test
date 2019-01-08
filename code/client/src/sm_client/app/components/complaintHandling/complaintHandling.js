// LINT_TAG 12CAFDF0BB7C201ADFD9C9DA2FCF49CE68E7BCFECE5770DFCC4D210F7EDCE13F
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
// import ncDiscrepancy from './ncDiscrepancy/ncDiscrepancy';
// import ncTaskPlan from './ncTaskPlan/ncTaskPlan';
// import ncDisposition from './ncDisposition/ncDisposition';
// import ncTypeList from './ncTypeList/ncTypeList';
// import ncActionHistory from './ncActionHistory/ncActionHistory';
import complaintHandlingDomain from './complaintHandling.domain';
import complaintHandlingService from './complaintHandling.svc';
import 'angular-ui-sortable';
import template from './complaintHandling.html!text';
import controller from './complaintHandlingState.controller';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import LoginIdFindForm from '../common/loginIdFindForm/loginIdFindForm';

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
    // ncDiscrepancy.name,
    // ncCauseCorrectiveAction.name,
    // ncApprovals.name,
    // ncTaskPlan.name,
    // ncDisposition.name,
    // ncClosure.name,
    // ncActionHistory.name,
    'reassigneefindform',
    'infodrilldownform',
    'loginidfindform',
    'attachmentBar'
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
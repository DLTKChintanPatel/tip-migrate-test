// LINT_TAG DCDE64CC3F9D9A5759B8BC2DC0D082DBA847A440C80CEABE2D3D14EC207D7EFA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncList from './ncList/ncList';
import ncIdentification from './ncIdentification/ncIdentification';
import ncCauseCorrectiveAction from './ncCauseCorrectiveAction/ncCauseCorrectiveAction';
import ncClosure from './ncClosure/ncClosure';
import ncApprovals from './ncApprovals/ncApprovals';
import ncDiscrepancy from './ncDiscrepancy/ncDiscrepancy';
import ncTaskPlan from './ncTaskPlan/ncTaskPlan';
import ncDisposition from './ncDisposition/ncDisposition';
import ncTypeList from './ncTypeList/ncTypeList';
import ncActionHistory from './ncActionHistory/ncActionHistory';
import nonconformanceDomain from './nonconformance.domain';
import nonconformanceService from './nonconformance.svc';
import 'angular-ui-sortable';
import template from './nonconformance.html!text';
import controller from './nonconformanceState.controller';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import LoginIdFindForm from '../common/loginIdFindForm/loginIdFindForm';
import LinkedCaCreationPrompt from '../common/linkedCaCreationPrompt/linkedCaCreationPrompt';
import messageDialogBox from '../messageDialogBox/messageDialogBox';

let nonconformanceComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let nonconformance = angular.module( 'app.nonconformance', [
    'ui.router',
    'ui.bootstrap',
    ncList.name,
    ncIdentification.name,
    ncDiscrepancy.name,
    ncCauseCorrectiveAction.name,
    ncApprovals.name,
    ncTaskPlan.name,
    ncDisposition.name,
    ncClosure.name,
    ncTypeList.name,
    ncActionHistory.name,
    'reassigneefindform',
    'infodrilldownform',
    'loginidfindform',
    'linkedcacreationprompt',
    'attachmentBar',
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nonconformance', {
                "abstract": true,
                "url":      '/nonconformance',
                "template": '<nonconformance></nonconformance>'
            } );
    } )
    .directive( 'nonconformance', nonconformanceComponent )
    .factory( 'nonconformancedomain', nonconformanceDomain.factory )
    .factory( 'nonconformanceservice', nonconformanceService.factory );
export default nonconformance;
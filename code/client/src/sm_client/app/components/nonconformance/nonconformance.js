// LINT_TAG 5DC53BFE71A841D0BDA4CC85184E7113B1210F000F94D8CA61363BA690032064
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
    'attachmentBar'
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
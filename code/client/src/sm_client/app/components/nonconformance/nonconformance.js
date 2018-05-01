'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
// import nonconformanceComponent from './nonconformance.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import ReassigneeFindForm from '../common/reassigneeFindForm/reassigneeFindForm';
import InfoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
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
/// import auditResult from './auditResult/auditResult';
import nonconformanceDomain from './nonconformance.domain';
import nonconformanceService from './nonconformance.svc';
import 'angular-ui-sortable';
//
import template from './nonconformance.html!text';
import controller from './nonconformanceState.controller';

let nonconformanceComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let nonconformance = angular.module('app.nonconformance', [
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
     'infodrilldownform'
    //  caDiscrepancy.name,
    //  caFollowUp.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance', {
                abstract: true,
                url: '/nonconformance',
                template: '<nonconformance></nonconformance>'
            });
    })
.directive('nonconformance', nonconformanceComponent)
.factory('nonconformancedomain', nonconformanceDomain.factory)
.factory('nonconformanceservice', nonconformanceService.factory);
export default nonconformance;
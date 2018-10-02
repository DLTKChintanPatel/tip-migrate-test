// LINT_TAG F26280D484A48A514EA18770AF7934238FEF11FF4330C0339F5576A85625E8EA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import InfoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import SfeClock from '../../common/sfeClock/sfeClock';
import ncList from './sfeNcList/sfeNcList';
import ncIdentification from './sfeNcIdentification/sfeNcIdentification';
import ncCauseCorrectiveAction from './sfeNcCauseCorrectiveAction/sfeNcCauseCorrectiveAction';
import ncClosure from './sfeNcClosure/sfeNcClosure';
import ncApprovals from './sfeNcApprovals/sfeNcApprovals';
import ncDiscrepancy from './sfeNcDiscrepancy/sfeNcDiscrepancy';
import ncTaskPlan from './sfeNcTaskPlan/sfeNcTaskPlan';
import ncDisposition from './sfeNcDisposition/sfeNcDisposition';
import ncTypeList from './sfeNcTypeList/sfeNcTypeList';
import ncActionHistory from './sfeNcActionHistory/sfeNcActionHistory';
import nonconformanceDomain from '../../nonconformance/nonconformance.domain';
import nonconformanceService from '../../nonconformance/nonconformance.svc';
import 'angular-ui-sortable';
import template from './sfeNonconformance.html!text';
import controller from '../../nonconformance/nonconformanceState.controller';

let sfeNonconformanceComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let sfeNonconformance = angular.module('sfeNonconformance', [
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
    'sfeclock'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance', {
                abstract: true,
                url: '/sfenonconformance',
                template: '<sfenonconformance></sfenonconformance>'
            });
    })
.directive('sfenonconformance', sfeNonconformanceComponent)
.factory('nonconformancedomain', nonconformanceDomain.factory)
.factory('nonconformanceservice', nonconformanceService.factory);

export default sfeNonconformance;
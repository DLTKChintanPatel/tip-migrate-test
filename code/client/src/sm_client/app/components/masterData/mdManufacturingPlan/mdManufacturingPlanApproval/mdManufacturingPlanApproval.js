// LINT_TAG 431E1FB8E8017EEC9BD4190AE9B8E7CB5654B29B1E2C6E3092ED77F1715A0836
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import mdManufacturingPlanApprovalComponent from './mdManufacturingPlanApproval.component';
import MdManufacturingPlanApprovalService from './mdManufacturingPlanApproval.svc';
import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';

let mdManufacturingPlanApproval = angular.module('mdManufacturingPlanApproval', [
    'ui.router',
    'ui.bootstrap',
    ReassigneeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.masterdata.mdmanufacturingplan.mdmanufacturingplanapproval', {
            "url":      '/mdmanufacturingplanapproval',
            "template": '<mdmanufacturingplanapproval></mdmanufacturingplanapproval>'
        });
    })
    .directive('mdmanufacturingplanapproval', mdManufacturingPlanApprovalComponent)
    .factory('mdManufacturingPlanApprovalService', MdManufacturingPlanApprovalService.factory);
export default mdManufacturingPlanApproval;
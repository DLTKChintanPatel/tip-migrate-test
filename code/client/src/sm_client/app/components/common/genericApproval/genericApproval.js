// LINT_TAG EC8E6F725665ECC69F39ADC12F6CAC55DA1ECB119DCEEAF8784DC0458DAE89A6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import gaApprovalsComponent from './genericApproval.component';
// import gaApprovalsService from './genericApproval.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import gaApprovalsService from './genericApproval.svc';

let gaApprovals = angular.module('gaApprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'infodrilldownform'
])
    // .config(($stateProvider, $urlRouterProvider)=>{
    //     $urlRouterProvider.otherwise('/');

    //     $stateProvider
    //         .state('app.gaapprovals', {
    //             url: '/gaapprovals',
    //             template: '<gaapprovals></gaapprovals>'
    //         });
    // })
    .directive('genericapprovals', gaApprovalsComponent)
    .factory('gaApprovalsService', gaApprovalsService.factory);

export default gaApprovals;
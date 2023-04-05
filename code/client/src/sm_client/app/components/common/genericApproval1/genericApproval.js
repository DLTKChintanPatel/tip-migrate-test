// LINT_TAG F86B88937BA796DB0A47026270366FF4DE7DFECCB72924EFB0DAE4DF1B2E5B40
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import gaApprovalsComponent from './genericApproval.component';
// import gaApprovalsService from './genericApproval.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import gaApprovalsService from './genericApproval.svc';
import messageDialogBox from "../../messageDialogBox/messageDialogBox";

let gaApprovals = angular.module('gaApprovals', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', infoDrilldownForm.name,
    messageDialogBox.name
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
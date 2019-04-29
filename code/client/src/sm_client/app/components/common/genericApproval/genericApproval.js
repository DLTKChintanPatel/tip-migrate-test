// LINT_TAG 24B1DF68AF90CCEE646E58FDD46157AE7A3D4527CAB86FF1DA5F1132EFC15F68
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import gaApprovalsComponent from './gaApprovals.component';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import gaApprovalsService from './gaApprovals.svc';

let gaApprovals = angular.module('gaApprovals', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gaapprovals', {
                url: '/gaapprovals',
                template: '<gaapprovals></gaapprovals>'
            });
    })
.directive('gaapprovals', gaApprovalsComponent)
.factory('gaApprovalsService', gaApprovalsService.factory);

export default gaApprovals;
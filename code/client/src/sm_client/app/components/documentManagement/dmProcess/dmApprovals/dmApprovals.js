'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import dmApprovalsComponent from './dmApprovals.component';
import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import dmApprovalsService from './dmApprovals.svc';

let dmApprovals = angular.module('dmApprovals', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmapprovals', {
                url: '/dmapprovals',
                template: '<dmapprovals></dmapprovals>'
            });
    })
.directive('dmapprovals', dmApprovalsComponent)
.factory('dmApprovalsService', dmApprovalsService.factory);

export default dmApprovals;
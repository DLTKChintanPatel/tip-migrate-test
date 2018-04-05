'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
// import ncApprovalsComponent from './ncApprovals.component';
import ncApprovalsService from '../../../nonconformance/ncApprovals/ncApprovals.svc';
// merged in from .component.js
import template from './sfeNcApprovals.html!text';
import controller from '../../../nonconformance/ncApprovals/ncApprovals.controller';

let ncApprovalsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let ncApprovals = angular.module('sfeNcApprovals', [
	'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfencapprovals', {
                url: '/sfencapprovals',
                template: '<sfencapprovals></sfencapprovals>'
            });
    })
.directive('sfencapprovals', ncApprovalsComponent)
.factory('ncApprovalsService', ncApprovalsService.factory);

export default ncApprovals;
// export default ncApprovalsComponent;
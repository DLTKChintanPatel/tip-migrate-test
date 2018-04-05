'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
// import ncDiscrepancyComponent from './ncDiscrepancy.component';
import ncDiscrepancyService from '../../../nonconformance/ncDiscrepancy/ncDiscrepancy.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncDiscrepancy/ncDiscrepancy.controller';
import template from './sfeNcDiscrepancy.html!text';

let ncDiscrepancyComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let ncDiscrepancy = angular.module('sfeNcDiscrepancy', [
	'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfencdiscrepancy', {
                url: '/sfencdiscrepancy',
                template: '<sfencdiscrepancy></sfencdiscrepancy>'
            });
    })
.directive('sfencdiscrepancy', ncDiscrepancyComponent)
.factory('ncDiscrepancyService', ncDiscrepancyService.factory);

export default ncDiscrepancy;
// export default ncDiscrepancyComponent;
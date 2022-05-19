'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCriteriaUsageService from '../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.svc';
// merged in from .component.js
import controller from '../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.controller';
import template from '../../../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.html-modified.js';

let specificCriteriaUsageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let specificCriteriaUsage = angular.module('workInstructionSpecCritUsage', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritusage', {
                url: '/workinstructionspeccritusage',
                template: '<workinstructionspeccritusage></workinstructionspeccritusage>'
            });
    })
.directive('workinstructionspeccritusage', specificCriteriaUsageComponent)
.factory('specificCriteriaUsageService', specificCriteriaUsageService.factory);

export default specificCriteriaUsage;
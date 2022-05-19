// LINT_TAG 77D7F45513638F9DE99691799C97D7CDF9D4B57C1BE8BC47601B572E386D7B2E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcPastResultsDetailsService from './spcPastResultsDetails.svc';
import spcPastResultsDomainStandalone from './spcPastResults.standalone.domain';
import spcPastResultsService from './../spcPastResults.svc';
import template from './spcPastResultsDetails.standalone.html-modified.js';
import controller from './spcPastResultsDetailsStandalone.controller';

let spcPastResultsDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let spcPastResultsDetails = angular.module('spcpastresultsstandalone', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
.directive('tipspcpastresultsdetails', spcPastResultsDetailsComponent)
.factory('spcPastResultsDetailsService', spcPastResultsDetailsService.factory)
.factory('spcPastResultsDomainStandalone', spcPastResultsDomainStandalone.factory)
.factory('spcPastResultsService', spcPastResultsService.factory);

export default spcPastResultsDetails;

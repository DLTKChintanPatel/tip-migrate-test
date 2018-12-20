// LINT_TAG 730161B440B1B92CF45C3BB1AF554736F26167C3937E50921042D7BC7684E0A5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcPastResultsDetailsService from './spcPastResultsDetails.svc';
import spcPastResultsDomainStandalone from './spcPastResults.standalone.domain';
import spcPastResultsService from './../spcPastResults.svc';
import template from './spcPastResultsDetails.standalone.html!text';
import controller from './spcPastResultsDetails.controller';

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

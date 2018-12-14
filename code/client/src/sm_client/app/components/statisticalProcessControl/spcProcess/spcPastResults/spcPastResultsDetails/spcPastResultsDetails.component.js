// LINT_TAG 514D9D7654343449F6CC0FD668D642D7935DF59EDA16D83089D07574A1920648
'use strict';
import template from './spcPastResultsDetails.html!text';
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

export default spcPastResultsDetailsComponent;

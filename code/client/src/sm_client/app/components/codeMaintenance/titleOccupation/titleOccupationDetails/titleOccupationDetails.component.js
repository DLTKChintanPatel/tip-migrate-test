// LINT_TAG 88BA67E9EF10AF9820FEF44B6A669F2EACA7F0F069D7DAFA6517A6E40ABEEA38
'use strict';

import template from './titleOccupationDetails.html-modified.js';
import controller from './titleOccupationDetails.controller';

let titleOccupationDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default titleOccupationDetailsComponent;

// LINT_TAG 64F0CE7A72032AEBAC9AF1E00F9F1AB91C4403752D4726BD4685B06A93DCA258
'use strict';

import template from './titleOccupationQuery.html-modified.js';
import controller from './titleOccupationQuery.controller';

let titleOccupationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default titleOccupationQueryComponent;

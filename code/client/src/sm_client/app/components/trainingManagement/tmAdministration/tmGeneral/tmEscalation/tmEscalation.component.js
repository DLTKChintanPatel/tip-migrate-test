// LINT_TAG FC6986E6E7262F9D5752F8E4D8DA619B40B9CC338009BCE9D1A0C32B75809D3C
'use strict';
import template from './tmEscalation.html-modified.js';
import controller from './tmEscalationState.controller';

let tmEscalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationComponent;
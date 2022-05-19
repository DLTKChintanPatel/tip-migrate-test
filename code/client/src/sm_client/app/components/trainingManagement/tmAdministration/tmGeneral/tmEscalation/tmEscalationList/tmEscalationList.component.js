// LINT_TAG A2438F7FBABD86C15BE87A64289FAF09018C8431DD4B19D0A9F725C0BD399532
'use strict';
import template from './tmEscalationList.html-modified.js';
import controller from './tmEscalationList.controller';

let tmEscalationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationListComponent;

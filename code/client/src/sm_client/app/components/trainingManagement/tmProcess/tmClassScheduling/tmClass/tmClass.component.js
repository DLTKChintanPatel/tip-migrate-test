// LINT_TAG 8146083B5D69FFAB8A9F07F03AB54969E460ADB8595EF736D79B3E823811CA29
'use strict';
import template from './tmClass.html!text';
import controller from './tmClass.controller';

let tmClassSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmClassSchedulingComponent;

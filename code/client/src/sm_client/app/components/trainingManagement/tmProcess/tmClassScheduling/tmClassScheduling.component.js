// LINT_TAG AD8537E4AE86C5B00A0DBC6F5FDC4B46EFEBF74E4AA88C6A5748447F8D6540A3
'use strict';
import template from './tmClassScheduling.html!text';
import controller from './tmClassSchedulingState.controller';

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

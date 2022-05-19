// LINT_TAG 6917AF9A6A616D5CE81605EDA7F4C7E4352619F81D28A1E4B381AF26FFB73055
'use strict';
import template from './chVoidComplaintQuery.html-modified.js';
import controller from './chVoidComplaintQuery.controller';

let chVoidComplaintQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chVoidComplaintQueryComponent;

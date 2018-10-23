// LINT_TAG DEB0A2647B72BB0A3A42D34F38E1ECCAEC4124A120526F8100151B00A7F13AE3
'use strict';
import template from './shipments.html!text';
import controller from './shipments.controller';

let shipmentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default shipmentsComponent;
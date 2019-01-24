// LINT_TAG 7D999E9361176F4310FDC97AF13A0C840EBDA8E76B619A546BAA2165C760B803
'use strict';
import template from './tmEscalationFormView.html!text';
import controller from './tmEscalationFormView.controller';

let tmEscalationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationFormViewComponent;

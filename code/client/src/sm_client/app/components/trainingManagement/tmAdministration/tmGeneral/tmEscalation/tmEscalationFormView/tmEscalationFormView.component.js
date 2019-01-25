// LINT_TAG C63E3B43702690A367FF57250FA972294F23F6803A01D0B1192E36724CE10988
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

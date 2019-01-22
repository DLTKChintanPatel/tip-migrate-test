// LINT_TAG 6562232EFA5DC426661BB4695099BDBE60506FEA6D9F9FBF9CAB9019F8C9F8F2
'use strict';
import template from './chEscalationFormView.html!text';
import controller from './chEscalationFormView.controller';

let chEscalationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chEscalationFormViewComponent;

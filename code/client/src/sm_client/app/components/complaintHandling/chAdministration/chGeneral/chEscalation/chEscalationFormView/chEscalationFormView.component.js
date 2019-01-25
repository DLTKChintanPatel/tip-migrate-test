// LINT_TAG B66E6BC57745FB655639D695070AE34B1E2879E4A25A1B8A0EBE1643D85BA715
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

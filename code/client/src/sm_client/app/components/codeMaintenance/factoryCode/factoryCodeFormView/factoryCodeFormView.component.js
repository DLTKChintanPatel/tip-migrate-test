// LINT_TAG E4DD0A491FEA8452FCC9D612012177F12011EE39DD59BDFD984B63F625DF88A1
'use strict';
import template from './factoryCodeFormView.html!text';
import controller from './factoryCodeFormView.controller';

let factoryCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeFormViewComponent;

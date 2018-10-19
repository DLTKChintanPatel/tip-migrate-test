// LINT_TAG CCA0A4A9370DF7722289AD3E35F2FC97FFB5E54D003FF8BD8715799C005CB461
'use strict';
import template from './factoryCode.html!text';
import controller from './factoryCode.controller';

let factoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeComponent;

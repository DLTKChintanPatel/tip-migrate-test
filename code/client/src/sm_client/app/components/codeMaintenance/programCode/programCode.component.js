// LINT_TAG 158840DE10ED7172902B6B1A4639FD54925FD89E9CB6D54ED2658173DE93D600
'use strict';
import template from './programCode.html!text';
import controller from './programCode.controller';

let programCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeComponent;
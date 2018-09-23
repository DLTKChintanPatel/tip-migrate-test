// LINT_TAG 7BA1C420C04453D94E7E8ABA6C60E7C1433D1211CB00DB530D076DC364F3CEF4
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
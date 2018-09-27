// LINT_TAG 9DDA73CB69E2B12F17A9F157B28459D5FC293C7414CE95707A6E1169641C0258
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
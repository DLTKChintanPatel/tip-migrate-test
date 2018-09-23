// LINT_TAG A3DE4B15516995BA5BAAB934A6127BC6FF7DAB82B95CDE3653A6B9EA9CDC8227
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
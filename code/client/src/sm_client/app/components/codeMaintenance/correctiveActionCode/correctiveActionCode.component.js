// LINT_TAG 4C18F05C4E9EE571FC491841A82632EE2BC6499451C0B0FB107F4FB0E07BC8C5
'use strict';
import template from './correctiveActionCode.html!text';
import controller from './correctiveActionCode.controller';

let correctiveActionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeComponent;
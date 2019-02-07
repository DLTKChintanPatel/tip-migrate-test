// LINT_TAG 27F206134A6BE34319E1B77B0C0C955B64CB22284A945A3BF137EE44F1F9CD2A
'use strict';
import template from './chTypeRelCauseCode.html!text';
import controller from './chTypeRelCauseCode.controller';

let chTypeRelCauseCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelCauseCodeComponent;
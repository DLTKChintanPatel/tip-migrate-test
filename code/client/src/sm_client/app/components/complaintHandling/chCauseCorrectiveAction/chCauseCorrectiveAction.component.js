// LINT_TAG 43B8B7113F87E43B980121A0711DCC6BC8B35D5AF607DBE8D3107AFC5CA3D794
'use strict';
import template from './chCauseCorrectiveAction.html-modified.js';
import controller from './chCauseCorrectiveAction.controller';

let chCauseCorrectiveActionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chCauseCorrectiveActionComponent;
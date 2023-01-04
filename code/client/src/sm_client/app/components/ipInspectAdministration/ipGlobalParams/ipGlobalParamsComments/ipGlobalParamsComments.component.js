// LINT_TAG 794E2A2A2B0C100818C542BB07AE857A2D318258C115FFAC0643A9626EB5A1C3
'use strict';
import template from './ipGlobalParamsComments.html-modified.js';
import controller from './ipGlobalParamsComments.controller';

let ipGlobalParamsCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipGlobalParamsCommentsComponent;

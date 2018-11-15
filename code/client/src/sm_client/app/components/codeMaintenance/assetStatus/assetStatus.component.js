// LINT_TAG C70ACC6EAC0AD8B1ACEFC6534152D8B7B96093F3EAA394E9C19491EDF2F1573C
'use strict';
import template from './assetStatus.html!text';
import controller from './assetStatusState.controller';

let assetStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusComponent;
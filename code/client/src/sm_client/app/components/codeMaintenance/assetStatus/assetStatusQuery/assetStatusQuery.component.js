// LINT_TAG E4564A9CD44FC8CDC4C9971F69A6614EAA254F68E4AAC45A06BA8DBE284C4551
'use strict';
import template from './assetStatusQuery.html!text';
import controller from './assetStatusQuery.controller';

let assetStatusQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusQueryComponent;

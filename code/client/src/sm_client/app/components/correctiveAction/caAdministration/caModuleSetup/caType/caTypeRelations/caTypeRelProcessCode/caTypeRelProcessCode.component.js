// LINT_TAG 64F22EE10776D136998077DE49FB95B2FE00FCBB5C38119D26362FB3B7A2125E
'use strict';
import template from './caTypeRelProcessCode.html!text';
import controller from './caTypeRelProcessCode.controller';

let caTypeRelProcessCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelProcessCodeComponent;
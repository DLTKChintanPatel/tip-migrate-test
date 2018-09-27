// LINT_TAG F6DC4CA95B08717E28BC84F626D6F9B5DA500DD3927A57BAB81CFEA902F4049E
'use strict';
import template from './programCodeQuery.html!text';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeQueryComponent;

// LINT_TAG D6CED2061856D3546B254474F7CE32012C2AAFD35A59646D84B8EE0270777EC1
'use strict';
import template from './caTypeRelStandardText.html!text';
import controller from './caTypeRelStandardText.controller';

let caTypeRelStandardTextComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelStandardTextComponent;
// LINT_TAG 139BB8552D6F58966F50E263AD574A11BB3488AD9C868D5595BC56E8679C7234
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
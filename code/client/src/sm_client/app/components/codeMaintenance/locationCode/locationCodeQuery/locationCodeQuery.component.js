// LINT_TAG 846D933086F8FD94B1984E0CD63F9A8B61691C88BFA4E55F5B800D5DB500A385
'use strict';
import template from './locationCodeQuery.html!text';
import controller from './locationCodeQuery.controller';

let locationCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeQueryComponent;

// LINT_TAG E12F13F8D02EB5118A005D9C2F380E888013A4AA1E9AA8A130B7A1BF6FCF73B1
'use strict';
import template from './escalation.html!text';
import controller from './escalation.controller';

let escalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default escalationComponent;
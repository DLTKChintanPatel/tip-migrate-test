// LINT_TAG F38F13D37EDC5ABA0EE9B99FE1CD50569B14727342B3A1E89118E05D4B1BF22A
'use strict';
import template from './caTypeRelations.html!text';
import controller from './caTypeRelations.controller';

let caTypeRelationsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelationsComponent;
// LINT_TAG A69CADC476E7EBD19CC9848983587AC234D08142F7F945CAF40A5DC437B061BD
'use strict';
import template from './dmCategoryQuery.html!text';
import controller from './dmCategoryQuery.controller';

let dmCategoryQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryQueryComponent;

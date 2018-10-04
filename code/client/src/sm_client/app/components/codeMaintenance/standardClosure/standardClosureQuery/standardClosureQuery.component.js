// LINT_TAG 34C708DEF06DAEDA276AF7762F38CDE89A6E4A4285C14477EC0E39B6BE2D66C6
'use strict';
import template from './standardClosureQuery.html!text';
import controller from './standardClosureQuery.controller';

let standardClosureQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureQueryComponent;

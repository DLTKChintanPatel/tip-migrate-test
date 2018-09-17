// LINT_TAG 12EBB0CEA26B4B3E26D7D77666D86F5CAF2058BB340EA9C7D7EFD19F4C434E8A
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

// LINT_TAG EFC55D3F6695B1F3A0FD8E0B1AEA3FBF2BC0DAB4C62A9284F5310276E5A458AE
'use strict';
import template from './standardClosureList.html!text';
import controller from './standardClosureList.controller';

let standardClosureListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureListComponent;

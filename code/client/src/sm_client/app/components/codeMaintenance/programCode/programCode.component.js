// LINT_TAG FDA0203C8F5D1DAE065EF3EEB22A132CDDD969CFD481E72488381AC838A9EF92
'use strict';
import template from './programCode.html!text';
import controller from './programCode.controller';

let programCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeComponent;
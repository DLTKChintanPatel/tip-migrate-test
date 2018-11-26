// LINT_TAG AAF5A5EB337B8C64E3C70897B0929ECA46DE1941D0E061F195216FCBCC53DA51
'use strict';
import template from './amTypeEscalation.html!text';
import controller from './amTypeEscalation.controller';

let amTypeEscalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeEscalationComponent;

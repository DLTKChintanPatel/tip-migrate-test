// LINT_TAG 294DCBD6BC608B813A3ED223AF9EB1432D64C1B373434477F9958B866FCED58C
'use strict';
import template from './tmPersonnelType.html!text';
import controller from './tmPersonnelType.controller';

let tmPersonnelTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeComponent;
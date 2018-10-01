// LINT_TAG 73A4A62FD67048A9D96D31FAAAF466818DF5D479A0E281268CBD3663431BD5B4
'use strict';
import template from './loginIdProjectAccess.html!text';
import controller from './loginIdProjectAccess.controller';

let loginIdProjectAccessComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdProjectAccessComponent;

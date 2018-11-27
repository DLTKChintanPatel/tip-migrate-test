// LINT_TAG 8236EE288F9BE088E9E08C9BA1E28ECAD78820D677EED1254C7F86E7FDDC6801
'use strict';
import template from './taskCode.html!text';
import controller from './taskCodeState.controller';

let taskCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeComponent;
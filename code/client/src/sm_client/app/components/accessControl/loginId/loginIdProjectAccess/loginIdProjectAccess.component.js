// LINT_TAG C4A0AAD023A75514CF53CE8A5799F3D9D55E840ECCEC9FC4D69FD8695D3D7067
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

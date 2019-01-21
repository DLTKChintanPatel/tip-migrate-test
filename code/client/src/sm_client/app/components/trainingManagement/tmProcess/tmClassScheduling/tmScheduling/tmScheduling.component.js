// LINT_TAG F62DDBB718F966229C6AF2C097107F3433CD91F0EC912BF956F5E62FB6AF85D
'use strict';

import template from './tmScheduling.html!text';
import controller from './tmScheduling.controller';

let tmClassSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmClassSchedulingComponent;

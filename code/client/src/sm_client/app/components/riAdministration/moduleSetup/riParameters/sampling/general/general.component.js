// LINT_TAG A9B67639D0EC63859D20216717153CD681C5C82C28BB4C422DA74023E218AECA
'use strict';
import template from './general.html!text';
import controller from './general.controller';

let generalComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default generalComponent;

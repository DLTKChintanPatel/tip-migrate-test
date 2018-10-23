// LINT_TAG CA61ADAEB9DA53488F810C07025BEFC0378CE0238A779F68A3B42F11F2C6EEA
'use strict';
import template from './factoryCode.html!text';
import controller from './factoryCode.controller';

let factoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeComponent;

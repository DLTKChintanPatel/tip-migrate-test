// LINT_TAG E63FB9350BD2E24F2ADB990F63C561AA1FE6CD19CA234B48EFC523F09A9A5B15
'use strict';
import template from './correctiveActionCodeList.html!text';
import controller from './correctiveActionCodeList.controller';

let correctiveActionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeListComponent;

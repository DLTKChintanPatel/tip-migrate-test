// LINT_TAG 3226511A82F6F1B76788463108ED8A08C756E7697759A7C37F0E5A9548356CC3
'use strict';
import template from './caTypeRelFactoryCode.html!text';
import controller from './caTypeRelFactoryCode.controller';

let caTypeRelFactoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelFactoryCodeComponent;
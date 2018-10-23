// LINT_TAG E0190AD283CADB2F14DB22EF7B963579503949CDE9DFC2C88A5C079D17395E43
'use strict';
import template from './partGroup.html!text';
import controller from './partGroup.controller';

let partGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupComponent;

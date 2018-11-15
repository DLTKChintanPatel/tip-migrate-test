// LINT_TAG 9D421219C7923CA4E87226B1C80B9F2C2BEB127FF65FDB0C9317B5D643E9CE88
'use strict';
import template from './keyWordQuery.html!text';
import controller from './keyWordQuery.controller';

let keyWordQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordQueryComponent;

// LINT_TAG A1E19D6AB7226B6C154268B69F545373DFC385831B5B6C5D0AFC3C8AA2C29FF2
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
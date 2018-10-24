// LINT_TAG D0D45ACFF888E8872ECCFE66B811E5C332AD611CB8AA02EB32B07587F60EA136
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

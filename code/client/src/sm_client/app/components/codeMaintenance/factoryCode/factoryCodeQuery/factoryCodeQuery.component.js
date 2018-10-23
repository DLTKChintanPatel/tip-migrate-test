// LINT_TAG 5823775E971D7B4C7B665AF5D25C56F7C8B164C8DF964ADD5C18B69E18A1EBC7
'use strict';
import template from './factoryCodeQuery.html!text';
import controller from './factoryCodeQuery.controller';

let factoryCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeQueryComponent;

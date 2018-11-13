// LINT_TAG 5572C1D035FE658BD3041EAA02AF3ED5D78760D75ED62006E6811F62DB8BDCA9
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
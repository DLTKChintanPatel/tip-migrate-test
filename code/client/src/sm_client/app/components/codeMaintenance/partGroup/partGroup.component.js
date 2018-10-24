// LINT_TAG 6E496064B682D34ECAD6E2C020A99A539B89F7B1812C025CE9C9926B9F79244E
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

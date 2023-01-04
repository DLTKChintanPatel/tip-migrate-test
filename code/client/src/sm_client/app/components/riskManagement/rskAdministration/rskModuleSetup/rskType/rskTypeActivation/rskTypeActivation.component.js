// LINT_TAG 2969238F92A19B737C17E0B102F274D8BF66B5D7AB7171D723BC26F234C0089E
'use strict';
import template from './rskTypeActivation.html-modified.js';
import controller from './rskTypeActivation.controller';

let RskTypeActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default RskTypeActivationComponent;
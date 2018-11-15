// LINT_TAG DE9952A9BC8BC0BF9C24E017C484E2C247E976C2C5A09B6A98D98375D62C52C5
'use strict';
import template from './caTypeRelDefectLocation.html!text';
import controller from './caTypeRelDefectLocation.controller';

let caTypeRelDefectLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelDefectLocationComponent;
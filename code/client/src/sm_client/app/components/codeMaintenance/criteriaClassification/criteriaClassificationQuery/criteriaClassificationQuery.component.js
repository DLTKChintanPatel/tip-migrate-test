// LINT_TAG B941EE1FEE206F3EB2A395034CFD35067866B6B75487E3D37ECAAC47F11EC971
'use strict';
import template from './criteriaClassificationQuery.html-modified.js';
import controller from './criteriaClassificationQuery.controller';

let criteriaClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default criteriaClassificationQueryComponent;

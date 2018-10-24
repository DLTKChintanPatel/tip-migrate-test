// LINT_TAG 527C1C106FC44DC278771027E4AEEDE3AFD5A33D90AA78D2A93F4760EF0A7324
'use strict';
import template from './commodityCode.html!text';
import controller from './commodityCode.controller';

let commodityCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeComponent;

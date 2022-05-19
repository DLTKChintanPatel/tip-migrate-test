// LINT_TAG F783DDCE008BC00504ABAE2917131BF11BC240DAD80A0059ECDB46C3628EFAF1
'use strict';
import template from './repair.html-modified.js';
import controller from './repair.controller';

let repairComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairComponent;

// LINT_TAG A46C649B435B60CFA98AB33D8FAB4628AB3E9C26209F93172AC02E6EB5D3BA1F
'use strict';
import template from './currentBusinessUnit.html!text';
import controller from './currentBusinessUnit.controller';

let currentBusinessUnitComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default currentBusinessUnitComponent;

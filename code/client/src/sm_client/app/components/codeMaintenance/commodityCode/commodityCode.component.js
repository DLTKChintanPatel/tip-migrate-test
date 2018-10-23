// LINT_TAG B4CA254F061E2E5AB725EFBC6C4DA54CF4DFAC6808DE519A138A814FE425D7CD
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

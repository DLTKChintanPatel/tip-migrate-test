// LINT_TAG 28D31C6C32201E5A215E3D004E24815DADF60CDDB20D063405B3508E33781903
'use strict';
import template from './programCode.html!text';
import controller from './programCode.controller';

let programCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeComponent;
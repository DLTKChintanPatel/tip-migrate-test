// LINT_TAG 1975AAECCF64A157DFDCCB7A891A54340388B738FCE80802DBD6DFE6236ECDA7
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
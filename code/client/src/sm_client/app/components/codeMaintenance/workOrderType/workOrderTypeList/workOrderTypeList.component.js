// LINT_TAG BCC1152077FBFC16F0A6C1F0BF8B4412BA19C2FEE93C7FFE16C989272DEC69C5
'use strict';
import template from './workorderTypeList.html!text';
import controller from './workorderTypeList.controller';

let workorderTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workorderTypeListComponent;

// LINT_TAG F12CC6B4AC812B48549ADEDC15430428162260AB3C41170D091AAC2DCC180B56
'use strict';
import template from './taskCode.html!text';
import controller from './taskCode.controller';

let taskCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeComponent;
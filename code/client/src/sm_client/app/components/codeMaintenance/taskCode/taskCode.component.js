// LINT_TAG CEBD4723C8E1164FF9AB046A755E9DEE435CD87EF89321B218BC27A1F4743BC3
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
// LINT_TAG 9E667086B85C733D22664CA0506D50E39E01473755C23FF5E018B3207AD4B1C
'use strict';
import template from './dispositionCode.html!text';
import controller from './dispositionCode.controller';

let dispositionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeComponent;
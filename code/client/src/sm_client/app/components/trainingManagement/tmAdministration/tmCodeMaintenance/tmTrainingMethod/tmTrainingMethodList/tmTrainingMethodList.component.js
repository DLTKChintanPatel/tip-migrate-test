// LINT_TAG 5962EE41346965A50FE72C2CC8F60837374863181646A8541409C1515C96190F
'use strict';
import template from './tmTrainingMethodList.html-modified.js';
import controller from './tmTrainingMethodList.controller';

let tmTrainingMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodListComponent;


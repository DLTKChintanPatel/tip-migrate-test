// LINT_TAG 208281FB298239FF195C68B56C35AA1A15E2775071667366CC38C9C85E50FC94
'use strict';
import template from './tmTrainingMethodFormView.html!text';
import controller from './tmTrainingMethodFormView.controller';

let tmTrainingMethodFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodFormViewComponent;

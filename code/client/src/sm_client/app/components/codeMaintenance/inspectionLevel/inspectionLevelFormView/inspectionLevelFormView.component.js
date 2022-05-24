// LINT_TAG 4A7FDA10809E490364B4FA9C3FE813FF7FCE08D0CB32839074150A5969C24513
'use strict';
import template from './inspectionLevelFormView.html-modified.js';
import controller from './inspectionLevelFormView.controller';

let inspectionLevelFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelFormViewComponent;

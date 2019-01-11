// LINT_TAG 74F7F99FEEF9EC8B4AF5DA31892F0A700D7B521A3E169974C768662A54676C2D
'use strict';
import template from './inspectionLevelFormView.html!text';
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

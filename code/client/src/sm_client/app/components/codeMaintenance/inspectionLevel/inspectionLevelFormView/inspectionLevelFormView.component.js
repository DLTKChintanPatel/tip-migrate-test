// LINT_TAG D519F0C48245E0D8EC7443B46480C2C14C1872E983580E5E33124B9A717B217C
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

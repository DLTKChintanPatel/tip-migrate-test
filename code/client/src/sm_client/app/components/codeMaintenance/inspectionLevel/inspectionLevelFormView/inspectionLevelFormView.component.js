// LINT_TAG 112E9431DB19F773A78351C6B93ABC3243640B802054318C0AB6F42009613224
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

// LINT_TAG E0A1EC2B8BB71D3C571694D7A94A567A1D98495C77C31CC10E7AF510FE6C4058
'use strict';
import template from './defectLocationFormView.html!text';
import controller from './defectLocationFormView.controller';

let defectLocationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectLocationFormViewComponent;

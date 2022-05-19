// LINT_TAG EF7CEEEC0A3C723E1CC9A11E50B72E7FE52F59E48CF245CF8C2539A48A650E3
'use strict';
import template from './defectLocationFormView.html-modified.js';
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

// LINT_TAG 595B4867E5F16E85E9FF1981EBDB22928AE5A4E647C3914E8C0C46D2FBECEF0D
'use strict';
import template from './gtProcessToolCriteria.html-modified.js';
import controller from './gtProcessToolCriteria.controller';

let gtProcessToolCriteriaComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtProcessToolCriteriaComponent;

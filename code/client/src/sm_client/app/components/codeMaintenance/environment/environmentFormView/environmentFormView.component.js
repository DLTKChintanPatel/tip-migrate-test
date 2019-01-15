// LINT_TAG E219606BA003EDA8E9CC14075DBE57194AE8078A1206F7345907D22E00C63B9E
'use strict';
import template from './environmentFormView.html!text';
import controller from './environmentFormView.controller';

let environmentFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentFormViewComponent;

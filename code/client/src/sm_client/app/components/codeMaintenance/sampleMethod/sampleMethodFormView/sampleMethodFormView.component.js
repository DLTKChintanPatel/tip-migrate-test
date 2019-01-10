// LINT_TAG 1D2EA7960D0CB9D630316692A2E74411F07D1E2928C136C5709A9869C9A5ADF5
'use strict';
import template from './sampleMethodFormView.html!text';
import controller from './sampleMethodFormView.controller';

let sampleMethodFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodFormViewComponent;

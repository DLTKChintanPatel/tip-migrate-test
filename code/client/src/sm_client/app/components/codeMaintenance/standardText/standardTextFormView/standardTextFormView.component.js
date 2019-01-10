// LINT_TAG F7DF13F37CC7FA106AA1061CB783BE6A359DA6FCBA419F049428128500BE1D78
'use strict';
import template from './standardTextFormView.html!text';
import controller from './standardTextFormView.controller';

let standardTextFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextFormViewComponent;

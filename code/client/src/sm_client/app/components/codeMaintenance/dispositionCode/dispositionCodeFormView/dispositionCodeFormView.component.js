'use strict';
import template from './dispositionCodeFormView.html!text';
import controller from './dispositionCodeFormView.controller';

let dispositionCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeFormViewComponent;

'use strict';
import template from './causeCodeFormView.html!text';
import controller from './causeCodeFormView.controller';

let causeCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeFormViewComponent;

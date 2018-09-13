// LINT_TAG 62C0F8461D04AC7502247873CCFB2D5AB6B2581078548357AC61E511BC70B157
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

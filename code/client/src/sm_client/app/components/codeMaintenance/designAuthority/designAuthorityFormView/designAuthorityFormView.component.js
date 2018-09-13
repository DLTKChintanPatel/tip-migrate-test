// LINT_TAG FCAF9EACF197636AC46F427FB82591E609B503F8E9C99DF1DF058FB114AC86B0
'use strict';
import template from './designAuthorityFormView.html!text';
import controller from './designAuthorityFormView.controller';

let designAuthorityFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityFormViewComponent;

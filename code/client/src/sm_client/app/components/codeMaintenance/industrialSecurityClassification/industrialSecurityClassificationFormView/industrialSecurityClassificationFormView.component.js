// LINT_TAG E607099073EE736F443F944CFEC1771C309029F8FD9A1BF03FD1AE8671C664FB
'use strict';
import template from './industrialSecurityClassificationFormView.html!text';
import controller from './industrialSecurityClassificationFormView.controller';

let industrialSecurityClassificationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default industrialSecurityClassificationFormViewComponent;

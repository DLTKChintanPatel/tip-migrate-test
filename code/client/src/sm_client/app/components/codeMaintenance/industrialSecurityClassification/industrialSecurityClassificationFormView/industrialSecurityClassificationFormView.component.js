// LINT_TAG 10D62F748104662475AFBDF0B56CA08F4F670D1A078468979D520CFAB401299E
'use strict';
import template from './industrialSecurityClassificationFormView.html-modified.js';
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

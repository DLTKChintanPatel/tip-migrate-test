// LINT_TAG AFDD52398AEAFC3F63E899E17FE5E40FEDC6F6857945C4A43496CBC3B5A21EEA
'use strict';
import template from './caCategoryFormView.html!text';
import controller from './caCategoryFormView.controller';

let caCategoryFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryFormViewComponent;

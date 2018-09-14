// LINT_TAG DDDA23707AF41B6E424EA22231EA3B2B939CE96B331DAF8D2BFF63B1FDD875A1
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

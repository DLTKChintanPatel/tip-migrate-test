// LINT_TAG 5597D0BBAF9A81BC3938B3335B2090A30FF94107048528389612E5811A9951FA
'use strict';
import template from './keyWordFormView.html!text';
import controller from './keyWordFormView.controller';

let keyWordFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordFormViewComponent;

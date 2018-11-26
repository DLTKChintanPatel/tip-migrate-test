// LINT_TAG 9428002811AE9AA6059EFC2316BBF5A5534D41E7C756EE4D168B01FECD2262B8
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

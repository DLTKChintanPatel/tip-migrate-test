// LINT_TAG 20AFA2FA8FA2C84CBD18EFFA9665736FFA2E57920A5CF34E495728266570F9CC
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

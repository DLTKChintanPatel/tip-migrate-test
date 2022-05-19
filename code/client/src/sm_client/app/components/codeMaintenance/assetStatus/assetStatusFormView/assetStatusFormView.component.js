// LINT_TAG 6772C81B7EBD0AEB0AE5FCBEFA3D7EFC1B8A821BC277A51E3A574CF04AB7EE52
'use strict';
import template from './assetStatusFormView.html-modified.js';
import controller from './assetStatusFormView.controller';

let assetStatusFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetStatusFormViewComponent;

// LINT_TAG 2E7AE12F6B483908987B2C3368159CE4D0FC4371B5B53CA0AE9CE3D0DCAD9B7C
'use strict';
import template from './assetClassificationFormView.html-modified.js';
import controller from './assetClassificationFormView.controller';

let assetClassificationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetClassificationFormViewComponent;

// LINT_TAG 3381149CE9AD19F246EEAB2BB69E91FA937570858DC346F7C95D22F4F79DD648
'use strict';
import template from './partGroupFormView.html-modified.js';
import controller from './partGroupFormView.controller';

let partGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupFormViewComponent;

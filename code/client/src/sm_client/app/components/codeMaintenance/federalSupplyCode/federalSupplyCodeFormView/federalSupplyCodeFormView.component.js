// LINT_TAG D2B407178BF4229351149BACB7FAD7ADB1C6D2286FF7D8F3D235DB9F214DE5B5
'use strict';
import template from './federalSupplyCodeFormView.html-modified.js';
import controller from './federalSupplyCodeFormView.controller';

let federalSupplyCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default federalSupplyCodeFormViewComponent;

// LINT_TAG 5666E9054FAE1AAC8CC40378F330B7B7F056EE8E52306513186350C776E15E8D
'use strict';
import template from './commodityCodeFormView.html-modified.js';
import controller from './commodityCodeFormView.controller';

let commodityCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeFormViewComponent;

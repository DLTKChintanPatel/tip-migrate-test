// LINT_TAG E7E087B7C1F22A21F7B4B118C651B4D99FB9C682B7C3A0D4E749F39463EF973B
'use strict';
import template from './commodityCodeQuery.html-modified.js';
import controller from './commodityCodeQuery.controller';

let commodityCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeQueryComponent;

// LINT_TAG 22ECE453ABD053AD197E0921A6CDDAF008B8112AA61784CE8A091D092D79AC3
'use strict';
import template from './tmPersonnelTypeList.html-modified.js';
import controller from './tmPersonnelTypeList.controller';

let tmPersonnelTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeListComponent;


// LINT_TAG A5D0E728655117D2ECCC73C275B9C7EC14668075E8390AD05067EB863D6F6F2B
'use strict';
import template from './dmCategoryFormView.html-modified.js';
import controller from './dmCategoryFormView.controller';

let dmCategoryFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryFormViewComponent;

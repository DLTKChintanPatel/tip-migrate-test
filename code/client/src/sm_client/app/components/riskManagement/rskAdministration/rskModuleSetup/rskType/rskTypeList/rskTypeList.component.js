// LINT_TAG B9B74D3B097CD63B97EC70197311816353E192C5A0EAEC65B0D4EBD9E6015353
'use strict';
import template from './rskTypeList.html-modified.js';
import controller from './rskTypeList.controller';

let rskTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskTypeListComponent;
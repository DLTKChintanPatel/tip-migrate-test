// LINT_TAG 4CAEE49D327E41C26015AE9459E6696087D1FEACECB6A6B9D5A6C8ACAD0BBF65
'use strict';
import template from './itemMasterPartNumber.html-modified.js';
import controller from './itemMasterPartNumber.controller';

let itemMasterPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterPartNumberComponent;

// LINT_TAG 9B80243E7CE164D027552864FD5D12401D052788BA0612496A36C5327D09B843
'use strict';
import template from './actionList.html-modified.js';
import controller from './actionList.controller';

let actionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default actionListComponent;

// LINT_TAG 783DFBB9C324EEAA34B5678D4443175F70B3500DD0647D326714CE4AE89FC074
'use strict';
import template from './itemMasterList.html-modified.js';
import controller from './itemMasterList.controller';

let itemMasterListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterListComponent;

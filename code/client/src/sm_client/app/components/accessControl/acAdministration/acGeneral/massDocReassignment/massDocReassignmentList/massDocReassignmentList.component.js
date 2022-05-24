// LINT_TAG 342A6106A395282B3369171867C45B2A1AB51C4D2E4AE707106E39ACEF6289B0
'use strict';
import template from './massDocReassignmentList.html-modified.js';
import controller from './massDocReassignmentList.controller';

let massDocReassignmentListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default massDocReassignmentListComponent;

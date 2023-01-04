// LINT_TAG F75151FFA7FD0341A7FC9F1BE5FCC8218065BAD1589033BB32550DEA8582B0A
'use strict';
import template from './serialNumAssignmentsList.html-modified.js';
import controller from './serialNumAssignmentsList.controller';

let serialNumAssignmentsListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default serialNumAssignmentsListComponent;

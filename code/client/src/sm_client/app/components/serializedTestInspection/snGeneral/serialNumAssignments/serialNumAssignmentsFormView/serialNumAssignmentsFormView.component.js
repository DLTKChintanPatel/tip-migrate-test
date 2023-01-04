// LINT_TAG 601FCEB7110D486748F921355DB33552661F98DEE2D6D73D9061D2639FC18550
'use strict';
import template from './serialNumAssignmentsFormView.html-modified.js';
import controller from './serialNumAssignmentsFormView.controller';

let serialNumAssignmentsFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default serialNumAssignmentsFormViewComponent;

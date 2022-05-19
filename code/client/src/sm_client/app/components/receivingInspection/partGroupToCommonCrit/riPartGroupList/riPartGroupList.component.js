// LINT_TAG 74A892C1580AA4F8D0CA7F92D582B1817BB9E6A1EDC3599F1344494E23967768
'use strict';

import template from './riPartGroupList.html-modified.js';
import controller from './riPartGroupList.controller';

let riPartGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPartGroupListComponent;

// LINT_TAG EAB0B6276A22567AA5F7D9BBE7937D57ADF044512E9D617C2DD344AB44BE4AF5
'use strict';

import template from './riPartGroupQuery.html-modified.js';
import controller from './riPartGroupQuery.controller';

let riPartGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPartGroupQueryComponent;

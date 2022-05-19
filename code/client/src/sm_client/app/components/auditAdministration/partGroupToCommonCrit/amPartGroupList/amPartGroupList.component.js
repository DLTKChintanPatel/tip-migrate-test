// LINT_TAG B399122C5C1F246F7D89495677072271DBB6F283951FDA26B8C52811F95A0C66
'use strict';

import template from './amPartGroupList.html-modified.js';
import controller from './amPartGroupList.controller';

let amPartGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amPartGroupListComponent;

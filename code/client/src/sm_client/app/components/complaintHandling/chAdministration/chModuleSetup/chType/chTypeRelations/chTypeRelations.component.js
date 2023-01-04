// LINT_TAG 13B4267B5E0C449A355DA5D017867A6A1315EFF0DA0081CBB061A6745FDC65D4
'use strict';
import template from './chTypeRelations.html-modified.js';
import controller from './chTypeRelations.controller';

let chTypeRelationsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelationsComponent;
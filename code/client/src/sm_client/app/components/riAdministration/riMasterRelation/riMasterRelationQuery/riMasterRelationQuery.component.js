// LINT_TAG EC00D81C8FEF9758FA7380F7E219B099C7B34160730F4D91BF3B07C4B16B955F
'use strict';
import template from './riMasterRelationQuery.html-modified.js';
import controller from './riMasterRelationQuery.controller';

let riMasterRelationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationQueryComponent;

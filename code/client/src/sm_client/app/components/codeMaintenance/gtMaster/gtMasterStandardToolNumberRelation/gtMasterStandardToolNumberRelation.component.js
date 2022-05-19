// LINT_TAG 40BEA536D3916814496E836CFE115980BF711E5E5EB30231608E7D3C51800F42
'use strict';
import template from './gtMasterStandardToolNumberRelation.html-modified.js';
import controller from './gtMasterStandardToolNumberRelation.controller';

let gtMasterStandardToolNumberRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gtMasterStandardToolNumberRelationComponent;

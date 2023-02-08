// LINT_TAG B6368A35FBA52FDF55A585300D54323DAD3C8E97DBC91E45BE9F9378A302F1D7
'use strict';
import template from './amLoginIdRelation.html-modified.js';
import controller from './amLoginIdRelation.controller';

let amLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amLoginIdRelationComponent;

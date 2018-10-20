// LINT_TAG 6E967555CBBAE315539AC5BA766592AA4D62828969FD816D13E1081A92604DC1
'use strict';
import template from './chLoginIdRelation.html!text';
import controller from './chLoginIdRelation.controller';

let chLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLoginIdRelationComponent;

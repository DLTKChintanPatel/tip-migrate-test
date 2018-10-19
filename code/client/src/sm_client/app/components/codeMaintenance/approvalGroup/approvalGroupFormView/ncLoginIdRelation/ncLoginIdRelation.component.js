// LINT_TAG B6DC367473B2D546E2D7BE2C27A4ED4D6A4F916359A49FEE0D433B994CE315EA
'use strict';
import template from './ncLoginIdRelation.html!text';
import controller from './ncLoginIdRelation.controller';

let ncLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncLoginIdRelationComponent;

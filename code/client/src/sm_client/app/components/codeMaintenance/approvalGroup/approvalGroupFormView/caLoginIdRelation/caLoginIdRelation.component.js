// LINT_TAG DE654E3F4FD48038FCAAFEE4848D722ACD448E7D217069955B51364BCC3DEFFE
'use strict';
import template from './caLoginIdRelation.html!text';
import controller from './caLoginIdRelation.controller';

let caLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caLoginIdRelationComponent;

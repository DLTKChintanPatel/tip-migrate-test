// LINT_TAG FE05CB6944D3EAD6A2AECA39F6721F465039C8DD2485F2A8611A50832D268106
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

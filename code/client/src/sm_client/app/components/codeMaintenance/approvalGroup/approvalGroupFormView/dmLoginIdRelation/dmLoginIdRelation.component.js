// LINT_TAG 1C04B4F32A6BD9B82C1EEDE45A2EE0120304FCE2BF0D6B594D251ECDB5C95FE4
'use strict';
import template from './dmLoginIdRelation.html!text';
import controller from './dmLoginIdRelation.controller';

let dmLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmLoginIdRelationComponent;

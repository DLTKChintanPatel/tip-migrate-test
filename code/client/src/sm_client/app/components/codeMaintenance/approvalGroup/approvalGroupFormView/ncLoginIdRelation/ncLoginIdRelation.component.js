// LINT_TAG 42BC1BAC3B0FD1454DB155BA1A1A10E0D33C4F38AE65D52F8BD4AF00BF4BF202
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

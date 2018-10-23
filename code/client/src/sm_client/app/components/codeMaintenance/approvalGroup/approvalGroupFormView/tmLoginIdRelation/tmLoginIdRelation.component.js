// LINT_TAG F132C57AE9E9DF810E7E2EC4E0B27D42051C8DC4B9538116CF981080E7AE2788
'use strict';
import template from './tmLoginIdRelation.html!text';
import controller from './tmLoginIdRelation.controller';

let tmLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmLoginIdRelationComponent;

// LINT_TAG A34583C54D9DF9419D98129057E5CC94F704A164E9B32DD328A21E23E3C04927
'use strict';
import template from './amCommonCriteriaDetail.html!text';
import controller from './amCommonCriteriaDetail.controller';

let amCommonCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaDetailComponent;

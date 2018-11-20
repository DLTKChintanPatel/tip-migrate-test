// LINT_TAG 6878AABBD66B6268CC9F402B8CA0BAF93402E8170C274CD01AF9822BEBAF97EC
'use strict';
import template from './amTypeCATypeRelation.html!text';
import controller from './amTypeCATypeRelation.controller';

let amTypeCATypeRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeCATypeRelationComponent;

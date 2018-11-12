// LINT_TAG D0334967B73D05729BC1695C9A00DC259F1FDE0C1F002DBCE78296D6761211E5
'use strict';
import template from './deptToApprRelation.html!text';
import controller from './deptToApprRelationState.controller';

let deptToApprRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default deptToApprRelationComponent;
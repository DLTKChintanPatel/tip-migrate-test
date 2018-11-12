// LINT_TAG EC79B58DE0961002F12F711146592D20B791F2076764058A151D1E415C6006AB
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
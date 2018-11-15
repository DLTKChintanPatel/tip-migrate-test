// LINT_TAG BC1C721B06F47AFCE052B9CC5FEAD60758093B2B719E7FF6EC7557925472A038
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
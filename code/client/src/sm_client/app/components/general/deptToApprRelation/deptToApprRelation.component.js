// LINT_TAG 6A914238466737AEADF4053135CCE9ED5F63E79556CD5153B5EB9AE0FE552437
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
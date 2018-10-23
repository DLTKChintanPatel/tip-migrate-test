// LINT_TAG 7720B2A8D7CC3B6DCD6063C78B1F468C1445F767968E7C6AD98F7433BC0C2FE8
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

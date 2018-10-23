// LINT_TAG 2EFB0D0BEAED5749410BB6DB03DEC0C9A0377DEE3E33021E5CE5A88B73E45E9B
'use strict';
import template from './chLoginIdRelation.html!text';
import controller from './chLoginIdRelation.controller';

let chLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLoginIdRelationComponent;

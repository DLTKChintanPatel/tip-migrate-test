// LINT_TAG 2378B245DB300FCCD0982F2B88061F849B89A5B1148B2D70A7E38B80D644AE93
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

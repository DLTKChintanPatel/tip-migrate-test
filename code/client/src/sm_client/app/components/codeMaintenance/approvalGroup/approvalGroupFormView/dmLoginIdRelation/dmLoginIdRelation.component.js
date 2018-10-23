// LINT_TAG DDBA56977428E5165CE9B4E333BFF36BFC2BFB38D7C100361F5EBE4EC709F8D9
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

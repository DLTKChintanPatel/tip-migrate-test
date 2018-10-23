// LINT_TAG 5703A40A7AB7826C5C0D37101C6A910BAC200768D1A49E7531D51BCB73EC4DCD
'use strict';
import template from './amLoginIdRelation.html!text';
import controller from './amLoginIdRelation.controller';

let amLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amLoginIdRelationComponent;

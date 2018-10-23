// LINT_TAG FAD063A86FAD62D86EE3F50FAEE429F32F4B0FB1E2FACBF1E4ECC1C6DFF8B6BB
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

// LINT_TAG EF342446F43DD59579B3385C4F691088C72D1E2A0A3D13A7BF5C9A8D567E6A7
'use strict';
import template from './tmLoginIdRelation.html!text';
import controller from './tmLoginIdRelation.controller';

let tmLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmLoginIdRelationComponent;

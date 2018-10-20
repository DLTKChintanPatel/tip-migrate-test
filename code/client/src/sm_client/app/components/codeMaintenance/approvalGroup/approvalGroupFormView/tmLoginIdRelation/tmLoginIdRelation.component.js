// LINT_TAG 8B88CAF6B44674C90D25DD948288B19C98D725CF0C717BEB3E2759592F532F8B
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

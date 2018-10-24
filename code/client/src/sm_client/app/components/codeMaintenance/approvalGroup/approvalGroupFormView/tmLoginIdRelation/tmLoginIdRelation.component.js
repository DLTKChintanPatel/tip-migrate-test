// LINT_TAG 2F9FE71098F20B567DD6182825F5CC259CBC7D1E4F0D6880E8849CCB11C02B86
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

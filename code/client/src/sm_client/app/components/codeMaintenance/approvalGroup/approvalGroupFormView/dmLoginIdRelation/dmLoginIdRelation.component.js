// LINT_TAG 1FF00087317AEBEE57CC6754C15DA2670B1B0A3AE2A44D878153DE104E5D1363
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

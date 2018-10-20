// LINT_TAG 8130F65BD978E6BDEF6C0052BA39192EBDCF3893DC9E7AA2F4CDDB22C52A4B0E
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

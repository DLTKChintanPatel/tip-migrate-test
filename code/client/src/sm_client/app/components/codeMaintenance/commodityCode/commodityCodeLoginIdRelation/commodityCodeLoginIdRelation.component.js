// LINT_TAG 539DA57EF17399AEC1A4413FC17B2FAAF4D9171FC9D14F19497F6F5D8F5642D2
'use strict';

import template from './commodityCodeLoginIdRelation.html!text';
import controller from './commodityCodeLoginIdRelation.controller';

let commodityCodeLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeLoginIdRelationComponent;

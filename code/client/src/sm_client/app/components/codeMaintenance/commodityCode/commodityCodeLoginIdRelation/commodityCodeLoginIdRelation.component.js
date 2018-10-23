// LINT_TAG 818A18F01F15B0ED0B5EBA0C5B2C11D282A38F27D80E15D0F9D5343A4B631678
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

// LINT_TAG A3C15EF90339101B3F5EA7B778DD0DE03F7BEA77F35473F98FE0BB310132F2AE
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

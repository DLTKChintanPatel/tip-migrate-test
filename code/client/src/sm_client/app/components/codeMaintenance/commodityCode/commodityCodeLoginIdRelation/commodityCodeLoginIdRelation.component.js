// LINT_TAG 3CFB3D2DCB687A823EB77AD92A560F9E1EECF93A262E33026306AD2DBA5B93CD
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

// LINT_TAG 20642B998E44E58D2D0F35159B21C5297AC48630E708AF80633E9DBCC7EE4555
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

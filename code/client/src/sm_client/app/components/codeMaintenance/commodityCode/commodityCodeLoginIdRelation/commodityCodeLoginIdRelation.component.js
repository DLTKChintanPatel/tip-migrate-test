// LINT_TAG 7DAB35945D3CA7E468EAD7D982C42ADCAAE768DBC6DFBF80D084CEE52DD27F53
'use strict';

import template from './commodityCodeLoginIdRelation.html-modified.js';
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

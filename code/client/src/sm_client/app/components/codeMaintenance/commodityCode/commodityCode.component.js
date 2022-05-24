// LINT_TAG F009E56778DB55815B68679F8452038CD32FF9D335CABCECA62EE6ADD12D05E3
'use strict';
import template from './commodityCode.html-modified.js';
import controller from './commodityCode.controller';

let commodityCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeComponent;

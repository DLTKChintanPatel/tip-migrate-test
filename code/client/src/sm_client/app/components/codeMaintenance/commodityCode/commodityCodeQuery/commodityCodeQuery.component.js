// LINT_TAG A33FB5CA90EAB1B53AF5B3F3B3A9009F3740774A636DFBF359B3743EAB6D92CF
'use strict';
import template from './commodityCodeQuery.html!text';
import controller from './commodityCodeQuery.controller';

let commodityCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeQueryComponent;

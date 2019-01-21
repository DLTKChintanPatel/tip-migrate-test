// LINT_TAG EF99E46EBE6EFA64E238643E10ED095852C3FB15A1AC76C5781D682683D0A73F
'use strict';
import template from './processCodeQuery.html!text';
import controller from './processCodeQuery.controller';

let processCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeQueryComponent;

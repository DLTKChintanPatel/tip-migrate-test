// LINT_TAG DE99102CBD12FCA6AC44532F382115A512AA2A8135967C0154CF2B637666FB8F
'use strict';
import template from './processCodeList.html!text';
import controller from './processCodeList.controller';

let processCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeListComponent;

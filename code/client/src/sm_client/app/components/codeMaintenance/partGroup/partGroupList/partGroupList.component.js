// LINT_TAG 17B27D1D04B34AD62F0B3BF862C1FA00B121E170C59ADB14E7505BBB37B9E433
'use strict';
import template from './partGroupList.html!text';
import controller from './partGroupList.controller';

let partGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupListComponent;

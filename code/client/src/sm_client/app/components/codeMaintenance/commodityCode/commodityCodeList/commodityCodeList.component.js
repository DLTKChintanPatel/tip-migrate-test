// LINT_TAG 1E2BC6B257F45CAD950D2FFCF01A8C89EB71EB1C815784C4AD5DCDF2647C9041
'use strict';
import template from './commodityCodeList.html!text';
import controller from './commodityCodeList.controller';

let commodityCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeListComponent;

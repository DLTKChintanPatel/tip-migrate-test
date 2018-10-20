// LINT_TAG 6270C7B4804C2A307A02B7CDB0FAB8958345A3C0EAD753E95C10DDCB6F1102C4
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

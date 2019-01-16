// LINT_TAG 9FFA2070B24469A24B83C3502BF0E7F4840700C1D3A3CA0219E41164A71B4B49
'use strict';
import template from './inspectionLevelToLotQty.html!text';
import controller from './inspectionLevelToLotQtyState.controller';

let inspectionLevelToLotQtyComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelToLotQtyComponent;
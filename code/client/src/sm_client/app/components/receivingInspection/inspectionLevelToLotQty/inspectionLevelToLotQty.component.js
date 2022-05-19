// LINT_TAG BA7C4CC758672D8416518CCBDE79333008138D29E47EDCA367E55EB8075C3838
'use strict';
import template from './inspectionLevelToLotQty.html-modified.js';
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
// LINT_TAG F5637A6635F3D4DA09DA592315B7B303A973942F882ED35374198D45A91F0736
'use strict';
import template from './inspectionLevelLotQtyRel.html!text';
import controller from './inspectionLevelLotQtyRel.controller';

let inspectionLevelLotQtyRelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelLotQtyRelComponent;
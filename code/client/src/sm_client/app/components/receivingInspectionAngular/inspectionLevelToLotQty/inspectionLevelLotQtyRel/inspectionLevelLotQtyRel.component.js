// LINT_TAG 37353AF4748BE9F3EBB7C92787EFDF33EAC4E3456A311DDCC5A0AD6EAAD39AE4
'use strict';
import template from './inspectionLevelLotQtyRel.html-modified.js';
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
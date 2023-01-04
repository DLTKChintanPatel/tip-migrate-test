// LINT_TAG 748D7C966DC6C1A0E04AE4B2AAEB2DF1DF90D10FDA0E7D3170D4E2FC8A6B5165
'use strict';
import template from './workInstructionList.html-modified.js';
import controller from './workInstructionList.controller';

let workInstructionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workInstructionListComponent;
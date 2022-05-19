// LINT_TAG C2F803D83D9BD4340555F6598FE3F7332F43FE2EB35757E03CCDD34FDFE4FB2D
'use strict';
import template from './internalCustSerialNumRelFormView.html-modified.js';
import controller from './internalCustSerialNumRelFormView.controller';

let internalCustSerialNumRelFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default internalCustSerialNumRelFormViewComponent;

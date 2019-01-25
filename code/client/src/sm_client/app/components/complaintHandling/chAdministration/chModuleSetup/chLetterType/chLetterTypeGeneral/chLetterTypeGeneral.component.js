// LINT_TAG 4BF125047BB7AD2F8B661AEA1E6E27A67C95F5A435847DC3EDC60C10A012AFEB
'use strict';
import template from './chLetterTypeGeneral.html!text';
import controller from './chLetterTypeGeneral.controller';

let chLetterTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chLetterTypeGeneralComponent;

// LINT_TAG B7F5B6F16EA0F7283752918889D06679EB5BD690A046120694128D10BD9CA998
'use strict';
import template from './defectCodeList.html!text';
import controller from './defectCodeList.controller';

let defectCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeListComponent;

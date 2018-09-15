// LINT_TAG 54FA3B68EC31FADD6215C86D9AA6F194A4D30E886AB23C1E7D182C56B009A7E5
'use strict';
import template from './correctiveActionCodeList.html!text';
import controller from './correctiveActionCodeList.controller';

let correctiveActionCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeListComponent;

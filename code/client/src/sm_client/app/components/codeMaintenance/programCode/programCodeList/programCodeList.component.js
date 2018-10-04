// LINT_TAG 5B27A548D525B6CB2612D28562AEB0A9AACA0BCA9FB76D4208DFCC8F6AB1B5D4
'use strict';
import template from './programCodeList.html!text';
import controller from './programCodeList.controller';

let programCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeListComponent;

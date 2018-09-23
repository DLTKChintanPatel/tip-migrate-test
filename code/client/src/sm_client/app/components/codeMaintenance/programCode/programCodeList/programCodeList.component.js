// LINT_TAG 35EA3241A9C0430BB33F6A8BF38096CE051F3E4983ABD7290E71AE245E764179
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

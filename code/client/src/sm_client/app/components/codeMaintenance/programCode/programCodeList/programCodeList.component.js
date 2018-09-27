// LINT_TAG 5189EB1CA8239FEA1AF3556098A59C1734478BB2FAAC6C99C9233ABEF7FC63D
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

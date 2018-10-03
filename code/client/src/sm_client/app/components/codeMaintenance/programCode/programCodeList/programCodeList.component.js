// LINT_TAG 507A0AAF582DD85A3C0E2137282A131E80B90F51E6B361955C9585F14E02C04C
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

// LINT_TAG 8768345CDE52003019D998B9E466E267221BB1091F2BFA6F617CC30AE9ADBFB9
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

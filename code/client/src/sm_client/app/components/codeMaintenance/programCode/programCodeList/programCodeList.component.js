// LINT_TAG 78D4BFFD31F04973325BA2B19C51E0884D3F3C42DD2A36E9C1E89653B2B985A2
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

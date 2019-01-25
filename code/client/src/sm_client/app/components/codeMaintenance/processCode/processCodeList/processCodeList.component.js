// LINT_TAG 432D89041BC376C489835D6ECAA07E8B2AB1ED745C8576C6F880AEBE4BAEC357
'use strict';
import template from './processCodeList.html!text';
import controller from './processCodeList.controller';

let processCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeListComponent;

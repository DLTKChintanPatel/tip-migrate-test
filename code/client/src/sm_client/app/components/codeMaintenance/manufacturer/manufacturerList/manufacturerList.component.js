// LINT_TAG 15FAB0B331E800567D7E5D633DA8D115246027A0B2F58D4B96339A765E100069
'use strict';
import template from './manufacturerList.html!text';
import controller from './manufacturerList.controller';

let manufacturerListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerListComponent;

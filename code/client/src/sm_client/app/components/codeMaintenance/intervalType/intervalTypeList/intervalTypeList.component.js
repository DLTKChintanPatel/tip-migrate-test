// LINT_TAG 33B540EBD5E1386C957DDF4AD17E0872850D1CC8EB90CD23C5F580DED1B92661
'use strict';
import template from './intervalTypeList.html!text';
import controller from './intervalTypeList.controller';

let intervalTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default intervalTypeListComponent;

// LINT_TAG 3822B823F78C01A7D08FF57B4BC0B32898B84D74CAB4AD48917511D3618C74BD
'use strict';
import template from './environmentList.html!text';
import controller from './environmentList.controller';

let environmentListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default environmentListComponent;

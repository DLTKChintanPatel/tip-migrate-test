// LINT_TAG 70D3E1EB6A4233BBD04869FF3B061FD095FE49FFFAE3386117CFFAD46189A3CF
'use strict';
import template from './factoryCodeQuery.html!text';
import controller from './factoryCodeQuery.controller';

let factoryCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeQueryComponent;

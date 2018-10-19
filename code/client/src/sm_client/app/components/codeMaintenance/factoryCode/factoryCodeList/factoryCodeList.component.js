// LINT_TAG 1F886967759E09746C9E8283C3AF2A89AA8624F89A2F79E04B4DF5626CD35DE0
'use strict';
import template from './factoryCodeList.html!text';
import controller from './factoryCodeList.controller';

let factoryCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeListComponent;

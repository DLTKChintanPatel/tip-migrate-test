// LINT_TAG 987FD69BC7E100A6934DCD1D2A19B7DC62FF2B17BAF6D89A47A421839F043B4E
'use strict';
import template from './loginIdList.html!text';
import controller from './loginIdList.controller';

let loginIdListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdListComponent;

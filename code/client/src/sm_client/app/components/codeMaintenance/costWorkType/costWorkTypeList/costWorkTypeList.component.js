// LINT_TAG 7918E94D5690924B1EF3AB88C32C03B3ED928DCDC700690099FC288D7D6B1195
'use strict';
import template from './costWorkTypeList.html!text';
import controller from './costWorkTypeList.controller';

let costWorkTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeListComponent;

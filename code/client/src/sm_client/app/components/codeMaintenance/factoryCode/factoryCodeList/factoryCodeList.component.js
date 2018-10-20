// LINT_TAG D46C4258E4A63A9FE1E971C9502D980CD806014A532B59DCEF7640CD9F3F6D7A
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

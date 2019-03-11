// LINT_TAG 56A4B6FE8EE500A1FB7C274F7C2A9AB4FB0F8B23A856B480950AE28AF58FB0E7
'use strict';
import template from './snParamsHistList.html!text';
import controller from './snParamsHistList.controller';

let snParamsHistListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsHistListComponent;

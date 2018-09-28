// LINT_TAG DD86E5BFB6EE31B6C9A773E34A3FE493793B27F8411123CAF30680C639302EC1
'use strict';
import template from './workorderTypeList.html!text';
import controller from './workorderTypeList.controller';

let workorderTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workorderTypeListComponent;

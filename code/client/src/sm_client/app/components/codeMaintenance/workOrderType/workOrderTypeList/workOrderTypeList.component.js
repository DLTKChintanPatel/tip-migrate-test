// LINT_TAG 75CE57429423929AA4CBE457ADA7B9F00F0B444174FC1685125FA60F13A9B86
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

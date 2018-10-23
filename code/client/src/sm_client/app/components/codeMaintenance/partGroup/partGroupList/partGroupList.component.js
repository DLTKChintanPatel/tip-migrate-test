// LINT_TAG 25C870E0962A3076EA3EA7EE8807D201F12F16244313488768DCE167940E55F6
'use strict';
import template from './partGroupList.html!text';
import controller from './partGroupList.controller';

let partGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupListComponent;

// LINT_TAG 75FBB29C4A722AA8557251A96F3C256A5672A2996C45BE4D878C2F1C1D5242A1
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

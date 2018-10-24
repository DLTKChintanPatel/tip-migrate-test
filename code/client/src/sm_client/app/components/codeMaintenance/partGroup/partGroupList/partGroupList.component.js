// LINT_TAG 1E5EBE3793C170F5C905FD0EF8280DFEFC819E05D0A95A2555EFA2DA9C82194D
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

// LINT_TAG 32B670BF2F035BF39B0CCA0AE7E8CD7DAABD226B9BE92EBDC4904BED182C45B6
'use strict';
import template from './approvalGroupList.html!text';
import controller from './approvalGroupList.controller';

let approvalGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupListComponent;

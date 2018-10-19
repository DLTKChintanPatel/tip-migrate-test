// LINT_TAG E5616E02331D40313765A5056359C0CB7B044B100F0C8C5925F6D7FC7505C45F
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

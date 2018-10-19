// LINT_TAG AE2A49A705EEC696317AA9E6C014B1C9E4326B0445CFB62AD6AB997422D9BE86
'use strict';
import template from './approvalGroup.html!text';
import controller from './approvalGroupState.controller';

let approvalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupComponent;
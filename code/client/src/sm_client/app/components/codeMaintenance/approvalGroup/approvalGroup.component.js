// LINT_TAG 8D72D7A7FC6CB5DF16A59E18C006B1D83B311722E53F43ED9DC0170443A96D0D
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
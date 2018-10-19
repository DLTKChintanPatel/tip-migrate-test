// LINT_TAG 973910BE38A5A0EA1A38B86261DDF4F871661BBA0E34AB6AE4C53DAEAD45D332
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
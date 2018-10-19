// LINT_TAG E2D0834B53477A19614696652EEB2A228378761A15238D7227D47F7E4188B168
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
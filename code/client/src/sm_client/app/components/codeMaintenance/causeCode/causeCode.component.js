// LINT_TAG FC6BE361611C7A9999CD11B5AE2E865C8B7C4F147B101F88157D27C9C7C3D886
'use strict';
import template from './causeCode.html!text';
import controller from './causeCode.controller';

let causeCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeComponent;
// LINT_TAG B591587BFF8D254CB4968EB2E610F4C5823DA1FBBEB01987417A2E7749C963D7
'use strict';
import template from './chList.html!text';
import controller from './chList.controller';

let chListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chListComponent;

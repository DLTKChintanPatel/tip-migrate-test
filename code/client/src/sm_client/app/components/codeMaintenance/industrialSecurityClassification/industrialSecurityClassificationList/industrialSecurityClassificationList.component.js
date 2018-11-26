// LINT_TAG 53AFA6E3E2AE4038357ABDE5B92D9DEABF0BAA330BD832DF4A450635855FB400
'use strict';
import template from './industrialSecurityClassificationList.html!text';
import controller from './industrialSecurityClassificationList.controller';

let industrialSecurityClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default industrialSecurityClassificationListComponent;

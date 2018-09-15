// LINT_TAG CD119257E1E84256D2DB55000DFD620A88470893028A4B26A6B8AADD3A494633
'use strict';
import template from './designAuthority.html!text';
import controller from './designAuthority.controller';

let designAuthorityComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityComponent;
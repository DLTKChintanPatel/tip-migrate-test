// LINT_TAG EC9810EF785653891AE7F3B0B37875F948687438107FFF105393E0FA9996A2C7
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
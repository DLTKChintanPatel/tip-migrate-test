// LINT_TAG B199A61B2E03671EFB23A902AC9946C20B01211204336F0E7B6E0015884B8DAF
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
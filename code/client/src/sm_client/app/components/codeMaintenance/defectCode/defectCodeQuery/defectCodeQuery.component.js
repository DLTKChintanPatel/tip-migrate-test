// LINT_TAG BC691B25D45158CE159C06FCA2CD23EAC2028120110B8469998BC982AABAEDF2
'use strict';
import template from './defectCodeQuery.html!text';
import controller from './defectCodeQuery.controller';

let defectCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeQueryComponent;

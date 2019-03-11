// LINT_TAG 4049A4EDDF341250321F8C69F3F40E0E88DB6C0E30291D8D9A08B4F504EC2E24
'use strict';
import template from './chClosure.html!text';
import controller from './chClosure.controller';

let chClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chClosureComponent;
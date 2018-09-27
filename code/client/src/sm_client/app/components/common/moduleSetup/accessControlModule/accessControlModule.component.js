// LINT_TAG 71A0096FE26806968604E79AAC104F6DAFF950D62930722987A3C03817B3E70B
'use strict';
import template from './accessControlModule.html!text';
import controller from './accessControlModule.controller';

let accessControlModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default accessControlModuleComponent;

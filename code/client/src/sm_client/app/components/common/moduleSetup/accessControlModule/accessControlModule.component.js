// LINT_TAG D6A935F10CF07CF631779E97125CAB038F5B1A45305314D672C3DA6EC6D7D22B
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

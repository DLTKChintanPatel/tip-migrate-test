// LINT_TAG 4130D2AC79D12478F051C9240F00F00F778630FFAFBBB37E97BAE5BFDDF0E4AE
'use strict';
import template from './documentManagementModule.html!text';
import controller from './documentManagementModule.controller';

let documentManagementModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default documentManagementModuleComponent;

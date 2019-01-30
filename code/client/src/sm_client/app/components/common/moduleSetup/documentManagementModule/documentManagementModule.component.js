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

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

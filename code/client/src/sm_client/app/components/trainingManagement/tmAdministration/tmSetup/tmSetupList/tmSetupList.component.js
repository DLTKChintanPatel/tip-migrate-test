'use strict';
import template from './tmSetupList.html!text';
import controller from './tmSetupList.controller';

let tmSetupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSetupListComponent;

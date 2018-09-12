'use strict';
import template from './itemMasterList.html!text';
import controller from './itemMasterList.controller';

let itemMasterListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterListComponent;

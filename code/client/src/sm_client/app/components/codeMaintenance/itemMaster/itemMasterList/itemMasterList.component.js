// LINT_TAG 9B23DE8876D9001EAFFAAD2D59EBC4B416BDACC2D6BAF5D7959BBD6BD615783D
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

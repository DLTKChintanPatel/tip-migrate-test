// LINT_TAG 98C3D45BD867C60154DDE8EE727CB24AD4F60061523E8EBDA1D0EF4AAC5EF274
'use strict';
import template from './caCategoryList.html!text';
import controller from './caCategoryList.controller';

let caCategoryListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryListComponent;

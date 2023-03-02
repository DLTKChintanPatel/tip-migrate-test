// LINT_TAG 9FC7BC7BD60EC0DB06CBF9DEFCB5CEEC805AA3D7D2EF769A2C9BB5ADACDF5AE6
'use strict';
import template from './inspectionLevelList.html-modified.js';
import controller from './inspectionLevelList.controller';

let inspectionLevelListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelListComponent;
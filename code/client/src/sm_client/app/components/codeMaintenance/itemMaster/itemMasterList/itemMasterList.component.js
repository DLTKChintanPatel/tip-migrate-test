// LINT_TAG 8C6498BDC6880E875BEF0EBAD432BBFA0B15253AE471C3D944EDF007E50C84A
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

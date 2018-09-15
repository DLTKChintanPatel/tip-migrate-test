// LINT_TAG DEC2DC907E7FDF89E45553B03A47A2E1CEA811D5074D8EBA70F8093ABFD705E6
'use strict';
import template from './itemMaster.html!text';
import controller from './itemMasterState.controller';

let itemMasterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterComponent;
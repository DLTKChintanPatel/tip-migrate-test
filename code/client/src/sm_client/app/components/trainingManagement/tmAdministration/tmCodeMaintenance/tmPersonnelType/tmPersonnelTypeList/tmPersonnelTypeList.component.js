// LINT_TAG 96BDA216C04D7575E1DE06EDEA24F6772DA142794095F103C66B40C2B9606095
'use strict';
import template from './tmPersonnelTypeList.html!text';
import controller from './tmPersonnelTypeList.controller';

let tmPersonnelTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeListComponent;


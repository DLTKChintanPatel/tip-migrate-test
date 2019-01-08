// LINT_TAG 3D96AFB280AE10A45B41952B2A222F5BA7AF7406C0BC708E40D521560BBECEA5
'use strict';
import template from './tmPersonnelType.html!text';
import controller from './tmPersonnelType.controller';

let tmPersonnelTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmPersonnelTypeComponent;
// LINT_TAG CD46EF751E3D4FDFF32AA84976FFA6816FB7A58C800DCD0679B5EC4B4363BF68
'use strict';

import template from './locationCodeBinLocation.html!text';
import controller from './locationCodeBinLocation.controller';

let locationCodeBinLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeBinLocationComponent;

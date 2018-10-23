// LINT_TAG 34D915FE642E8B3CDFA49CC2B1E7ED420F3B6F276C44D4D7F00E51A9B9758CC8
'use strict';
import template from './locationCode.html!text';
import controller from './locationCode.controller';

let locationCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeComponent;

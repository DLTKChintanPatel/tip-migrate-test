// LINT_TAG 699CFA047B29FD3D5CAF8C128CDEEDC11BEFECC68C44C6574AB7786E6F6A699E
'use strict';
import template from './riParameters.html!text';
import controller from './riParametersState.controller';

let riParametersComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riParametersComponent;
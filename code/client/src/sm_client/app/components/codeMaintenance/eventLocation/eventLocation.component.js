// LINT_TAG B10CF3A36B894D2AF8568FFF8725736E9E5D17A691C7AAA2FAF49E01088A44F6
'use strict';
import template from './eventLocation.html-modified.js';
import controller from './eventLocationState.controller';

let eventLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationComponent;
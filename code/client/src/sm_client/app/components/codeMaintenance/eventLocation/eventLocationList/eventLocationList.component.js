// LINT_TAG 51C8047765251B97A15966E5BC132E447DB2EF0155D62E6A7ADB3E0808F96245
'use strict';
import template from './eventLocationList.html-modified.js';
import controller from './eventLocationList.controller';

let eventLocationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default eventLocationListComponent;

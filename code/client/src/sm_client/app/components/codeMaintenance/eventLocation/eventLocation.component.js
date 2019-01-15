// LINT_TAG ABA101BA2B144DD38AB6E6E71DF66C9B0DC8AEC30038F8BC384BC139433E8536
'use strict';
import template from './eventLocation.html!text';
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
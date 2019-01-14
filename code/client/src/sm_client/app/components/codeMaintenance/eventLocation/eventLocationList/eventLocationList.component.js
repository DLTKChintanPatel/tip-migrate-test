// LINT_TAG BECDC776B98D84CA14E32C8851FE24A0FD6A13DDACDB7CCF13F18A77BE624774
'use strict';
import template from './eventLocationList.html!text';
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

'use strict';

import template from './sfeTestInspectNcCreate.html-modified.js';
import controller from './sfeTestInspectNcCreate.controller';

let sfeTestInspectNcCreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeTestInspectNcCreateComponent;
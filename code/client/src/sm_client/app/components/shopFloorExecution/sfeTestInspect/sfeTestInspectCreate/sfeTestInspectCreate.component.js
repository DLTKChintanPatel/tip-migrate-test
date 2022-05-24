'use strict';
import template from './sfeTestInspectCreate.html-modified.js';
import controller from './sfeTestInspectCreate.controller';

let sfeTestInspectCreateComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: false,
		bindToController: false
	};
};

export default sfeTestInspectCreateComponent;

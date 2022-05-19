// LINT_TAG E347F98B65D3040154B33BD4055FB5FF4033A8940F8709C374E33ED5136CA7E9
'use strict';
import template from './procedureCode.html-modified.js';
import controller from './procedureCode.controller';

let procedureCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureCodeComponent;

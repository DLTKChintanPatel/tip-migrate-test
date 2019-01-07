// LINT_TAG 1D0924DEE339848AD494B768FA75E8DE1E7577F568632ECE126CC57FD4740F5
'use strict';
import template from './manufacturerList.html!text';
import controller from './manufacturerList.controller';

let manufacturerListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerListComponent;

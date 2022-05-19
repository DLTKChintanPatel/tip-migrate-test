// LINT_TAG EC5F1242A62DB6D6F57C8CA99BF648314DA59E6F4E3F1C82CF1DF98BE664DB74
'use strict';
import template from './project.html-modified.js';
import controller from './projectState.controller';

let projectComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default projectComponent;
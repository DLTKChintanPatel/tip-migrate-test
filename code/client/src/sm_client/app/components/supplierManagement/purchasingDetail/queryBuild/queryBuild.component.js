'use strict';
import template from './queryBuild.html-modified.js';
import controller from './queryBuild.controller';

let queryBuildComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default queryBuildComponent;
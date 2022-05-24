'use strict';
import template from './vmrQueryBuild.html-modified.js';
import controller from './vmrQueryBuild.controller';

let vmrQueryBuildComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default vmrQueryBuildComponent;
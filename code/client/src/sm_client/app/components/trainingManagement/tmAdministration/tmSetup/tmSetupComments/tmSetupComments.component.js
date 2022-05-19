'use strict';
import template from './tmSetupComments.html-modified.js';
import controller from './tmSetupComments.controller';

let tmSetupCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSetupCommentsComponent;

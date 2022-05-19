// LINT_TAG 28AA6F27B4EBADE79663CE7EF248077E57E9395BBF7A4ECF3D5FFE68FEA8E4D0
'use strict';
import template from './classSchedulingQuery.html-modified.js';
import controller from './classSchedulingQuery.controller';

let classSchedulingQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default classSchedulingQueryComponent;

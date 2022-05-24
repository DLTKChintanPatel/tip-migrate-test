// LINT_TAG D042A29C6F550F23989CA48D57E4A8D26296FD6D0366E720C89DF74E135B81B7
'use strict';
import template from './spcParametersRevisionHistory.html-modified.js';
import controller from './spcParametersRevisionHistory.controller';

let spcParametersRevisionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcParametersRevisionHistoryComponent;

// LINT_TAG 500423911DE5CA8882F2CB6B7D95E1C275E3F7D29DD1496CF817BC4EDAFB19DE
'use strict';
import template from './spcPastResults.html-modified.js';
import controller from './spcPastResultsState.controller';

let spcPastResultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcPastResultsComponent;
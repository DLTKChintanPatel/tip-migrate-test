// LINT_TAG 9D1FCA77CBBB7E621C61A117D48D7ABB4C7EFC78A26C180FA44CD8E09EA0A07B
'use strict';
import template from './spcPastResultsList.html-modified.js';
import controller from './spcPastResultsList.controller';

let spcPastResultsListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcPastResultsListComponent;

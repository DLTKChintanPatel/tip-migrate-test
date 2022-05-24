// LINT_TAG F761CB70707F6A01F6E4E202ED4FAADEBA90157F831FA3DA69C6456603B447A4
'use strict';
import template from './spcPastResultsDetails.html-modified.js';
import controller from './spcPastResultsDetailsNonStandalone.controller';

let spcPastResultsDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcPastResultsDetailsComponent;

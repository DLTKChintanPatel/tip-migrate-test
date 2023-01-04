// LINT_TAG 4AE26BA588300B8B55F7A02C7E866ECB80BFEEAF353F577051D65F3C5A0B624B
'use strict';
import template from './spcPastResultsQuery.html-modified.js';
import controller from './spcPastResultsQuery.controller';

let spcPastResultsQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcPastResultsQueryComponent;

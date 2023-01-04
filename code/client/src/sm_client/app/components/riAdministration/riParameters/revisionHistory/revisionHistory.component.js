// LINT_TAG 2308900DB546BE0D3159A41A6F563FF24D4E34CB236E316274D083F7B1B21985
'use strict';
import template from './revisionHistory.html-modified.js';
import controller from './revisionHistory.controller';

let revisionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default revisionHistoryComponent;

// LINT_TAG FF0FEDAAE9EA850DA27379013D7C98835E2AEC1B6ED2CFCB27E4A988109503F8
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

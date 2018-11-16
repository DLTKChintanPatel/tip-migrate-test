// LINT_TAG FA257358EC81F8EA1236C1DF3EB67AFF75A93213058CB987F9CC819FCCF31BFA
'use strict';
import template from './revisionHistory.html!text';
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

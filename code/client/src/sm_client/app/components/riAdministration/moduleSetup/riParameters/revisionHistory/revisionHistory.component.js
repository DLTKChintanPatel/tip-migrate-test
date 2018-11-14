// LINT_TAG FD994AD9D41114098EA515A5F4B7142AC71CBCAF707DC91E92674FCB8F4A27B3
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

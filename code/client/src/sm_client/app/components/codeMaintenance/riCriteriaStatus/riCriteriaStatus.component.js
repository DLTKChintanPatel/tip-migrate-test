// LINT_TAG 48B7DF1930CAB68370AFD835128A5AF26F1BFAAF264C369F54FA9724C938D791
'use strict';
import template from './riCriteriaStatus.html!text';
import controller from './riCriteriaStatusState.controller';

let riCriteriaStatusComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusComponent;
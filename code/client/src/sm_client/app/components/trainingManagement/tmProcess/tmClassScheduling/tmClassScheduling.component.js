// LINT_TAG F5BAE461329696D0051DBCD60AFADD9172790518C5AF7D8B096AC7E876302ADD
'use strict';
import template from './tmClassScheduling.html!text';
import controller from './tmClassSchedulingState.controller';

let tmClassSchedulingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmClassSchedulingComponent;

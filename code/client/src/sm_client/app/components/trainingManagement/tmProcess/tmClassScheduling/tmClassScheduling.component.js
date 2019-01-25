// LINT_TAG 1C496563351532C2A9A7FA0B74AC9D960124C873DCFFDA767EAE68E676ECE236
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

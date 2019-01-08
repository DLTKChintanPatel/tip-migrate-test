// LINT_TAG 31F261F68AA41C0A76BBB1AA83A02380991F038535F771A39899174F2986A84B
'use strict';
import template from './tmTrainingMethodList.html!text';
import controller from './tmTrainingMethodList.controller';

let tmTrainingMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodListComponent;


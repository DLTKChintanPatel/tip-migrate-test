// LINT_TAG 2B87557140CA96C87B6AACCD6B399519D105913318C32667714F953FF70638AE
'use strict';
import template from './tmTrainingTypeQuery.html!text';
import controller from './tmTrainingTypeQuery.controller';

let tmTrainingTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeQueryComponent;

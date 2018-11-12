// LINT_TAG 39D400B90530C819453CDE19CD36D542EDD3888D09CE36FA0A00D2F12EA13F9F
'use strict';
import template from './RIInitiation.html!text';
import controller from './RIInitiation.controller';

let RIInitiationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			okfunction: '@',
		},
		bindToController: true
	};
};

export default RIInitiationComponent;

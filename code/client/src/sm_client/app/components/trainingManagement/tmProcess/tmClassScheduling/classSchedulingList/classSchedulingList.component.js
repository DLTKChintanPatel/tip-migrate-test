// LINT_TAG 5139EBEF52F6C409539921906F9A475658C52FB3401F0338AF2D53D0CF90D8EF
'use strict';
import template from './classSchedulingList.html!text';
import controller from './classSchedulingList.controller';

let classSchedulingListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default classSchedulingListComponent;

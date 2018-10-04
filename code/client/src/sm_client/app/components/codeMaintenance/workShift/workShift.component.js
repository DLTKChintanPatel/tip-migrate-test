// LINT_TAG E04A5B6BD41A2AF04782C45AE7953197186C5FDBF9B33AAB03E325A477E9F5D3
'use strict';
import template from './workShift.html!text';
import controller from './workShiftState.controller';

let workShiftComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workShiftComponent;
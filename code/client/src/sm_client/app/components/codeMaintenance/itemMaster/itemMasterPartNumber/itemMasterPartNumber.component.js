// LINT_TAG DC1287D5F39A4F6B3B0FB7FD92ADB6CC51AFEA6EE34B8754E011A25C34E771C6
'use strict';
import template from './itemMasterPartNumber.html!text';
import controller from './itemMasterPartNumber.controller';

let itemMasterPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterPartNumberComponent;

// LINT_TAG 9F8B68E1405730CD3F63128E9A9A708CF095EC59B9012821C11E023AA53E060C
'use strict';
import template from './chProductComplaint.html!text';
import controller from './chProductComplaint.controller';

let chProductComplaintComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProductComplaintComponent;
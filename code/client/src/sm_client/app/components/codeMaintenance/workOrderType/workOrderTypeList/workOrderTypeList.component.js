// LINT_TAG B56CC6F3EC428FE008F9B414F9086D74735AEB48506423BB800156A48E05ABA2
'use strict';
import template from './workorderTypeList.html!text';
import controller from './workorderTypeList.controller';

let workorderTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workorderTypeListComponent;

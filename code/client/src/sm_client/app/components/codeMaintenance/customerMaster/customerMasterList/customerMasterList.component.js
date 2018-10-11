// LINT_TAG 4CB98EC916858E2EE20F49F8290A938AB732429F119AE474E5A66990973C0279
'use strict';
import template from './customerMasterList.html!text';
import controller from './customerMasterList.controller';

let customerMasterListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterListComponent;

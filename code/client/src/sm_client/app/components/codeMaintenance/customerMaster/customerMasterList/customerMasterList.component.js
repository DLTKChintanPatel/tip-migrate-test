// LINT_TAG 190986CB26E204DD6E7A0BCFA9667F8F2E2063B0E2CCADA5EAFAAEA22D7852DF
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

// LINT_TAG E8D9386CBAB60869F64A86A89A9504007C615D3B9ADDFF7D4B2DB2D4766092E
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

// LINT_TAG EF05BA216B642901B76AEA7D7390F43769113047359BBBC17FA9BF6289885126
'use strict';
import template from './defectCodeList.html!text';
import controller from './defectCodeList.controller';

let defectCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeListComponent;

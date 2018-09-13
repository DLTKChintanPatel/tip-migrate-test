// LINT_TAG DEE3F929FD5892AF0CE93CBCFD35100F14D55F97841EE04B262A176823A5FC52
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

// LINT_TAG 233D34B23153D4DBD0CDEADAD6B4C8B4DC449C71EA101C7747FFBB128B1606C2
'use strict';
import template from './defectCodeList.html-modified.js';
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

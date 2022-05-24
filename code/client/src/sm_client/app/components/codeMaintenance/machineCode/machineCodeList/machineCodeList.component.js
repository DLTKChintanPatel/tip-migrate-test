// LINT_TAG 5513F337919FE6375CE306BED52BFD59C2C82DC1C6B0B473E02E7F0E7DF86B42
'use strict';
import template from './machineCodeList.html-modified.js';
import controller from './machineCodeList.controller';

let machineCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default machineCodeListComponent;

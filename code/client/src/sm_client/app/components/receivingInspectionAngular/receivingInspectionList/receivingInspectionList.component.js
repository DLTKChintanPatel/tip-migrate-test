// LINT_TAG E012AD7BDC65B99415293732C0232522F30EA672129A9EC67383234B640F76B
'use strict';
import template from './receivingInspectionList.html-modified.js';
import controller from './receivingInspectionList.controller';

let receivingInspectionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default receivingInspectionListComponent;

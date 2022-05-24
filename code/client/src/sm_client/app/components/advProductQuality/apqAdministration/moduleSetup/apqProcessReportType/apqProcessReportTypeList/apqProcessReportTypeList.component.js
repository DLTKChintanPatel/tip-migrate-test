// LINT_TAG 239D9954FAD078A7D3B354EAAFFCC5CAFA742CADA0E8681149EE11B59F6F3F7D
'use strict';
import template from './apqProcessReportTypeList.html-modified.js';
import controller from './apqProcessReportTypeList.controller';

let apqProcessReportTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default apqProcessReportTypeListComponent;
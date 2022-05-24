// LINT_TAG 239D9954FAD078A7D3B354EAAFFCC5CAFA742CADA0E8681149EE11B59F6F3F7D
'use strict';
import template from './cmProcessReportTypeList.html-modified.js';
import controller from './cmProcessReportTypeList.controller';

let cmProcessReportTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default cmProcessReportTypeListComponent;
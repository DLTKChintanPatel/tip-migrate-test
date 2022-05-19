// LINT_TAG A1BEE934E65DC7F9BB6F59EA743A1968A40256CBFA6ErskA816F00DD95BE59615
'use strict';
import template from './rskProcessReportTypeGeneral.html-modified.js';
import controller from './rskProcessReportTypeGeneral.controller';

let rskProcessReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskProcessReportTypeGeneralComponent;
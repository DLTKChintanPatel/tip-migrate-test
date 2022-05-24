// LINT_TAG A1BEE934E65DC7F9BB6F59EA743A1968A40256CBFA6EcmA816F00DD95BE59615
'use strict';
import template from './cmProcessReportTypeGeneral.html-modified.js';
import controller from './cmProcessReportTypeGeneral.controller';

let cmProcessReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default cmProcessReportTypeGeneralComponent;
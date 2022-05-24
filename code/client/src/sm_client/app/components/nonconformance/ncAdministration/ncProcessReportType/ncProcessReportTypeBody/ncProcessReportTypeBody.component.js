// LINT_TAG 360377DFAFFB2814FC026A9B9B35DF711B2235B9D3822426D1AEA06DD6A0260B
'use strict';

import template from './ncProcessReportTypeBody.html-modified.js';
import controller from './ncProcessReportTypeBody.controller';

let ncProcessReportTypeBodyComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeBodyComponent;
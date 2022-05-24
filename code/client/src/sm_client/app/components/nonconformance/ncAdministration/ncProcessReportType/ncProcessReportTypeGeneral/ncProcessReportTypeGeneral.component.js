// LINT_TAG 4F8ED0F3C740710B1BC8E1B33FDCAED66DD3AE7C9EE5AF2D30E1D93D5B6BBFDF
'use strict';

import template from './ncProcessReportTypeGeneral.html-modified.js';
import controller from './ncProcessReportTypeGeneral.controller';

let ncProcessReportTypeGeneralComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeGeneralComponent;
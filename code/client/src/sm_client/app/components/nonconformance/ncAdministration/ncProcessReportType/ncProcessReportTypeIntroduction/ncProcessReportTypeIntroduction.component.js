// LINT_TAG B6C3338AC15525B5271D7834A21460ABAC9E99DA5772568F46D9936CDB7639C
'use strict';

import template from './ncProcessReportTypeIntroduction.html-modified.js';
import controller from './ncProcessReportTypeIntroduction.controller';

let ncProcessReportTypeIntroductionComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeIntroductionComponent;
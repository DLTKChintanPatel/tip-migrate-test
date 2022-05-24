// LINT_TAG EDB3D7D2608E7283E594CC527F2C4C06415ABC97F33FF1C89049927FCA788D0B
'use strict';
import template from './apqProcessReportTypeIntroduction.html-modified.js';
import controller from './apqProcessReportTypeIntroduction.controller';

let apqProcessReportTypeIntroductionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default apqProcessReportTypeIntroductionComponent;
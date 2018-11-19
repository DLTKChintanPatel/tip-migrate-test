// LINT_TAG D0587BEA59CBEC27DB0284CF4E65EE6A0866FC9D6A71406EED8AFA41D4877843
'use strict';
import template from './caProcessReportTypeIntroduction.html!text';
import controller from './caProcessReportTypeIntroduction.controller';

let caProcessReportTypeIntroductionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caProcessReportTypeIntroductionComponent;
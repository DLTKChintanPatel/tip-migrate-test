// LINT_TAG D0587BEA59CBEC27DB0284CF4E65EE6A0866FC9D6A71406EED8AFA41D4877843
'use strict';
import template from './caProcessReportTypeGeneral.html!text';
import controller from './caProcessReportTypeGeneral.controller';

let caProcessReportTypeGeneralComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caProcessReportTypeGeneralComponent;
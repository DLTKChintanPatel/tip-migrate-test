// LINT_TAG DA2ED03F81D0170D0878FA8289E9B7D8EDAF6FD13391A1CF44349F4FF831D5E3
'use strict';
import template from './chProcessReportTypeIntroduction.html!text';
import controller from './chProcessReportTypeIntroduction.controller';

let chProcessReportTypeIntroductionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeIntroductionComponent;
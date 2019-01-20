// LINT_TAG 3755F5D944C899FA24104817CF1936C8B2E371B8EF9BA026563DC58F93172BE6
'use strict';
import template from './chProcessReportTypeBodyAndClosing.html!text';
import controller from './chProcessReportTypeBodyAndClosing.controller';

let chProcessReportTypeBodyAndClosingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeBodyAndClosingComponent;
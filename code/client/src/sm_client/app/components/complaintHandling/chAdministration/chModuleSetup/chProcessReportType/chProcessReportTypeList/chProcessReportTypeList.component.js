// LINT_TAG 328C55491FD9D882356FB29F262A8D540E412AD0277B75A54171DA2F724218C1
'use strict';
import template from './chProcessReportTypeList.html!text';
import controller from './chProcessReportTypeList.controller';

let chProcessReportTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chProcessReportTypeListComponent;
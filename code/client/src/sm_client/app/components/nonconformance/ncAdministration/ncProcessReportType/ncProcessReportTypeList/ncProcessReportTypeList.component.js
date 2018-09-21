// LINT_TAG 193A888F9FE18AEA6BFD1B3C03DCC92CBECD4375D7204F1CC21C4C6FAD189F60
'use strict';

import template from './ncProcessReportTypeList.html!text';
import controller from './ncProcessReportTypeList.controller';

let ncProcessReportTypeListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeListComponent;
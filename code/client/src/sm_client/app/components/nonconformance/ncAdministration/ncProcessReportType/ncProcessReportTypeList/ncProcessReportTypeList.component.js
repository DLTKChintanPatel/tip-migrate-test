// LINT_TAG 41E9802A173096867C45E1743CDC9B2291C24AB24258EF4542060F67A97BF2F8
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
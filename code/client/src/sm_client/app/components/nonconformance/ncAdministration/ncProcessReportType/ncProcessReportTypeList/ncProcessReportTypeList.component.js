// LINT_TAG 902D6F1F419B44BA3F065A4580F67544DBC08249E3A3CB5ED8A6455B05270AF9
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
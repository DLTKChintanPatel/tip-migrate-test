// LINT_TAG CE79F565144F51E5A6DF1BD54BF37E99840A9141A54DE1A056A853BA1813DC06
'use strict';

import template from './ncProcessReportTypeList.html-modified.js';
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
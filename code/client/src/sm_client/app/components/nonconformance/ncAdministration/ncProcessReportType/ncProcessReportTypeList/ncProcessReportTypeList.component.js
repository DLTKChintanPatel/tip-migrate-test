// LINT_TAG B9A90B864555E65D6083830677B18DEA0FC6D2A9F8B4FAA82C17713AFA497244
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
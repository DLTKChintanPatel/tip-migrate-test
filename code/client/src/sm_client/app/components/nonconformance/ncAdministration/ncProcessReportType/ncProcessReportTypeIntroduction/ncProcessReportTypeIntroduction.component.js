// LINT_TAG DB7531145753489BBF5580E571B8A8BB3257D12947C9A00BFD3F25020008DB25
'use strict';

import template from './ncProcessReportTypeIntroduction.html!text';
import controller from './ncProcessReportTypeIntroduction.controller';

let ncProcessReportTypeIntroductionComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncProcessReportTypeIntroductionComponent;
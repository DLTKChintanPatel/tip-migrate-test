// LINT_TAG EECAF8318C9C926AD71149850A294E7E80471E540EB9D5F6B6CA34F4376E6B26
'use strict';

import template from './ncEscalationList.html!text';
import controller from './ncEscalationList.controller';

let ncEscalationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncEscalationListComponent;
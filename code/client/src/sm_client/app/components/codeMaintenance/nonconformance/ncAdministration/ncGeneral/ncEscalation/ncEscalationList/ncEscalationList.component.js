// LINT_TAG BD61133B3E7A9ED9F68AB8C73266DB43236C9827F86515C138064A1B4B06B0D7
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
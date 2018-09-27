// LINT_TAG 1269665611EA32D4A7848F4CE3C269555DF780E2D66DE5DBE10A5E8F6641419D
'use strict';

import template from './ncEscalationResult.html!text';
import controller from './ncEscalationResult.controller';

let ncEscalationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncEscalationResultComponent;
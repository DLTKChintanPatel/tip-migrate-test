// LINT_TAG 98E9EC8D6C840D3BBAD3FA4D6755A7C9A21BCEA86260AF2A7103C086EFC8EBEF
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
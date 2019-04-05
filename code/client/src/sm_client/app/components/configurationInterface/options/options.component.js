// LINT_TAG DFA93539AFD1CAEC690EE77AD8609252A057ABA34E064560B5A0D0AF7B047DED
'use strict';

import template from './options.html!text';
import controller from './options.controller';

let optionsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default optionsComponent;
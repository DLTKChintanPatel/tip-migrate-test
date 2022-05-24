// LINT_TAG EE6CC9D832B08B67E78D83015509F2D88685619F602449F93274FAA29282F827
'use strict';

import template from './exportData.html-modified.js';
import controller from './exportData.controller';

let exportDataComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default exportDataComponent;
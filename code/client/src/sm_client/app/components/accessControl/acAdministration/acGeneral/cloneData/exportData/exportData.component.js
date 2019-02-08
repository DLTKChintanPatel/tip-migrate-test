// LINT_TAG 6934212876462DDFE6E5160A564B79BF911DFE233587A6D7524C25AB85A760DE
'use strict';

import template from './exportData.html!text';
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
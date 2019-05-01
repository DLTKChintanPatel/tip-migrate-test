// LINT_TAG D9AC609408B36564A641C68181CD5E15E609F7977A22E6EC4ACEFEDE596714F3
'use strict';

import template from './fracas.html!text';
import controller from './fracas.controller';

let fracasComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default fracasComponent;
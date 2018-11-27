// LINT_TAG 3704FB9406DE3A792C1B6D7A183A4C73BED42FA88992D9778E3C0B435FCD314F
'use strict';

import template from './programToProjectRelationProjectCode.html!text';
import controller from './programToProjectRelationProjectCode.controller';

let programToProjectRelationProjectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToProjectRelationProjectCodeComponent;